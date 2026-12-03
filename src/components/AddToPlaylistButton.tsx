import { useState } from 'react';
import { ListMusic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AddToPlaylistDialog from '@/components/AddToPlaylistDialog';
import type { PlaylistItemRef } from '@/lib/playlistMedia';

/** Self-contained "Add to Playlist" button with its own dialog. */
const AddToPlaylistButton = ({ item, title, className }: { item: PlaylistItemRef; title: string; className?: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outline" size="sm" className={className} onClick={() => setOpen(true)}>
        <ListMusic className="w-4 h-4 mr-2" />
        Add to Playlist
      </Button>
      <AddToPlaylistDialog open={open} onOpenChange={setOpen} item={item} resourceTitle={title} />
    </>
  );
};

export default AddToPlaylistButton;
