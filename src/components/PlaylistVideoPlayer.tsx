import { useEffect, useRef } from 'react';
import Player from '@vimeo/player';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import type { VideoSource } from '@/lib/playlistMedia';

/** Plays one playlist video and reports when it finishes so the next item can start. */
const PlaylistVideoPlayer = ({ video, title, onEnded }: { video: VideoSource; title: string; onEnded: () => void }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;

  useEffect(() => {
    if (video.type !== 'vimeo' || !iframeRef.current) return;
    const player = new Player(iframeRef.current);
    player.on('ended', () => endedRef.current());
    return () => { player.off('ended'); };
  }, [video]);

  return (
    <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
      {video.type === 'vimeo' && (
        <iframe
          ref={iframeRef}
          key={video.id}
          src={`https://player.vimeo.com/video/${video.id}?autoplay=1`}
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
      )}
      {video.type === 'youtube' && (
        <iframe
          key={video.id}
          src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title}
        />
      )}
      {video.type === 'file' && (
        <video
          key={video.url}
          src={video.url}
          controls
          autoPlay
          controlsList="nodownload noplaybackrate"
          onContextMenu={(e) => e.preventDefault()}
          onEnded={() => endedRef.current()}
          className="w-full h-full"
        />
      )}
    </AspectRatio>
  );
};

export default PlaylistVideoPlayer;
