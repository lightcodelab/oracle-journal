import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { parseVideoSource, playlistInsertColumns, resolvePlaylistAudio, PlaylistItemRef, VideoSource } from '@/lib/playlistMedia';
import { getCardGuidedAudio } from '@/lib/cardGuidedAudio';

export interface Playlist {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
  track_count?: number;
}

export interface PlaylistTrack {
  id: string;
  playlist_id: string;
  resource_id: string;
  track_order: number;
  added_at: string;
  // Joined fields
  title?: string;
  audio_url?: string;
  display_image_url?: string;
  media_kind: 'audio' | 'video';
  video?: VideoSource | null;
}

export const usePlaylists = () => {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchPlaylists = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { data, error } = await supabase
      .from('playlists')
      .select('*, playlist_tracks(id)')
      .eq('user_id', session.user.id)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching playlists:', error);
      return;
    }

    const mapped: Playlist[] = (data || []).map((p: any) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      created_at: p.created_at,
      updated_at: p.updated_at,
      track_count: p.playlist_tracks?.length || 0,
    }));

    setPlaylists(mapped);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPlaylists();
  }, [fetchPlaylists]);

  const createPlaylist = async (name: string, description?: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return null;

    const { data, error } = await supabase
      .from('playlists')
      .insert({ user_id: session.user.id, name, description: description || null })
      .select()
      .single();

    if (error) {
      toast({ title: 'Error', description: 'Failed to create playlist.', variant: 'destructive' });
      return null;
    }

    await fetchPlaylists();
    toast({ title: 'Playlist Created', description: `"${name}" has been created.` });
    return data;
  };

  const deletePlaylist = async (playlistId: string) => {
    const { error } = await supabase
      .from('playlists')
      .delete()
      .eq('id', playlistId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to delete playlist.', variant: 'destructive' });
      return;
    }

    await fetchPlaylists();
    toast({ title: 'Playlist Deleted', description: 'Playlist has been removed.' });
  };

  const renamePlaylist = async (playlistId: string, name: string) => {
    const { error } = await supabase
      .from('playlists')
      .update({ name })
      .eq('id', playlistId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to rename playlist.', variant: 'destructive' });
      return;
    }

    await fetchPlaylists();
  };

  const addTrackToPlaylist = async (playlistId: string, item: PlaylistItemRef) => {
    const { data: existing } = await supabase
      .from('playlist_tracks')
      .select('track_order')
      .eq('playlist_id', playlistId)
      .order('track_order', { ascending: false })
      .limit(1);

    const nextOrder = existing && existing.length > 0 ? existing[0].track_order + 1 : 0;
    const insertData: any = { playlist_id: playlistId, track_order: nextOrder, ...playlistInsertColumns(item) };

    const { error } = await supabase
      .from('playlist_tracks')
      .insert(insertData);

    if (error) {
      if (error.code === '23505') {
        toast({ title: 'Already Added', description: 'This is already in the playlist.' });
      } else {
        toast({ title: 'Error', description: 'Failed to add track.', variant: 'destructive' });
      }
      return false;
    }

    await fetchPlaylists();
    toast({ title: 'Added', description: 'Added to your playlist.' });
    return true;
  };

  const removeTrackFromPlaylist = async (trackId: string) => {
    const { error } = await supabase
      .from('playlist_tracks')
      .delete()
      .eq('id', trackId);

    if (error) {
      toast({ title: 'Error', description: 'Failed to remove track.', variant: 'destructive' });
      return;
    }

    await fetchPlaylists();
  };

  /** Persist a new ordering. Pass track ids in their desired order. */
  const reorderTracks = async (orderedTrackIds: string[]) => {
    const updates = orderedTrackIds.map((id, index) =>
      supabase.from('playlist_tracks').update({ track_order: index }).eq('id', id)
    );
    const results = await Promise.all(updates);
    const failed = results.find((r) => r.error);
    if (failed?.error) {
      toast({ title: 'Error', description: 'Failed to reorder tracks.', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const fetchPlaylistTracks = useCallback(async (playlistId: string): Promise<PlaylistTrack[]> => {
    const { data, error } = await supabase
      .from('playlist_tracks')
      .select(`
        id,
        playlist_id,
        resource_id,
        lesson_id,
        resource_audio_file_id,
        lesson_audio_file_id,
        track_order,
        added_at,
        media_kind,
        healing_resources (
          title,
          audio_file_url,
          vimeo_embed_url,
          display_image_url,
          healing_resource_audio_files ( file_url, file_name )
        ),
        content_resources (
          title,
          main_media_kind,
          main_media_file_url,
          main_media_embed_url,
          thumbnail_url
        ),
        cards ( card_title, content_sections ),
        lessons (
          title,
          audio_url,
          lesson_audio_files ( file_url, file_name )
        ),
        healing_resource_audio_files ( file_url, file_name ),
        lesson_audio_files ( file_url, file_name )
      `)
      .eq('playlist_id', playlistId)
      .order('track_order', { ascending: true });

    if (error) {
      console.error('Error fetching tracks:', error);
      return [];
    }

    return (data || []).map((t: any) => {
      const resource = t.healing_resources;
      const lesson = t.lessons;
      const content = t.content_resources;
      const card = t.cards;
      const mediaKind: 'audio' | 'video' = t.media_kind === 'video' ? 'video' : 'audio';
      let video: VideoSource | null = null;
      const pub = (bucket: string, path: string | null | undefined) => {
        if (!path) return null;
        if (path.startsWith('http') || path.startsWith('/')) return path;
        return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
      };

      let audioUrl: string | null = null;
      let title = 'Unknown Track';
      let imageUrl: string | null = null;

      if (card) {
        if (mediaKind === 'audio') {
          const clearing = getCardGuidedAudio(card.content_sections);
          title = `${card.card_title || 'Card'} — ${clearing.name}`;
          audioUrl = clearing.url || null;
        } else {
          title = `${card.card_title || 'Card'} — Clearing Video`;
          video = parseVideoSource(card.content_sections?.vimeo_video);
        }
      } else if (content) {
        title = content.title || title;
        imageUrl = pub('content-thumbnails', content.thumbnail_url);
        if (mediaKind === 'video') {
          video = content.main_media_kind === 'video_embed'
            ? parseVideoSource(content.main_media_embed_url)
            : parseVideoSource(pub('content-main-media', content.main_media_file_url));
        } else {
          title = `${title} — Audio`;
          audioUrl = pub('content-main-media', content.main_media_file_url);
        }
      } else if (resource && mediaKind === 'video') {
        title = resource.title || title;
        video = parseVideoSource(resource.vimeo_embed_url);
        imageUrl = pub('healing-resource-images', resource.display_image_url);
      } else if (resource) {
        const audio = resolvePlaylistAudio(resource.title || title, t.resource_audio_file_id,
          t.healing_resource_audio_files, resource.audio_file_url, resource.healing_resource_audio_files);
        title = audio.title;
        audioUrl = audio.url;
        if (audioUrl && !audioUrl.startsWith('http')) {
          const { data: urlData } = supabase.storage.from('healing-resource-images').getPublicUrl(audioUrl);
          audioUrl = urlData.publicUrl;
        }
        imageUrl = resource.display_image_url || null;
        if (imageUrl && !imageUrl.startsWith('http')) {
          const { data: urlData } = supabase.storage.from('healing-resource-images').getPublicUrl(imageUrl);
          imageUrl = urlData.publicUrl;
        }
      } else if (lesson) {
        const audio = resolvePlaylistAudio(lesson.title || title, t.lesson_audio_file_id,
          t.lesson_audio_files, lesson.audio_url, lesson.lesson_audio_files);
        title = audio.title;
        audioUrl = audio.url;
        if (audioUrl && !audioUrl.startsWith('http') && !audioUrl.startsWith('/')) {
          const { data: urlData } = supabase.storage.from('content-main-media').getPublicUrl(audioUrl);
          audioUrl = urlData.publicUrl;
        }
      }

      return {
        id: t.id,
        playlist_id: t.playlist_id,
        resource_id: t.resource_id,
        track_order: t.track_order,
        added_at: t.added_at,
        title,
        audio_url: audioUrl,
        display_image_url: imageUrl,
        media_kind: mediaKind,
        video,
      };
    });
  }, []);

  return {
    playlists,
    loading,
    createPlaylist,
    deletePlaylist,
    renamePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    reorderTracks,
    fetchPlaylistTracks,
    refetch: fetchPlaylists,
  };
};
