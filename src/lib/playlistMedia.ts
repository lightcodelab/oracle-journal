/** A playable video source for playlists and ritual steps. */
export type VideoSource =
  | { type: 'vimeo'; id: string }
  | { type: 'youtube'; id: string }
  | { type: 'file'; url: string };

/**
 * Turn a stored video value (a Vimeo/YouTube link, a bare Vimeo number,
 * or a direct video file link) into something the player can show.
 */
export function parseVideoSource(raw: string | null | undefined): VideoSource | null {
  const v = (raw ?? '').trim();
  if (!v) return null;
  if (/^\d+$/.test(v)) return { type: 'vimeo', id: v };
  const vimeo = v.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { type: 'vimeo', id: vimeo[1] };
  const yt = v.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]+)/);
  if (yt) return { type: 'youtube', id: yt[1] };
  if (/^https?:\/\//.test(v) && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(v)) return { type: 'file', url: v };
  return null;
}

/** What a member is adding to a playlist. */
export interface PlaylistItemRef {
  mediaKind: 'audio' | 'video';
  resourceId?: string; // healing practice
  contentResourceId?: string; // Devotion content resource
  lessonId?: string;
  cardId?: string;
  audioFileId?: string; // a specific audio on a page with several
}

/** Columns to insert for an item; the specific audio file only applies to audio. */
export function playlistInsertColumns(item: PlaylistItemRef): Record<string, string> {
  const row: Record<string, string> = { media_kind: item.mediaKind };
  if (item.resourceId) row.resource_id = item.resourceId;
  if (item.contentResourceId) row.content_resource_id = item.contentResourceId;
  if (item.lessonId) row.lesson_id = item.lessonId;
  if (item.cardId) row.card_id = item.cardId;
  if (item.mediaKind === 'audio' && item.audioFileId) {
    if (item.lessonId) row.lesson_audio_file_id = item.audioFileId;
    else if (item.resourceId) row.resource_audio_file_id = item.audioFileId;
  }
  return row;
}

interface PlaylistAudioFile {
  file_url: string;
  file_name: string;
}

/** Never substitute the main teaching when an explicitly selected file is unavailable. */
export function resolvePlaylistAudio(
  title: string,
  selectedId: string | null | undefined,
  selected: PlaylistAudioFile | null | undefined,
  legacyUrl: string | null | undefined,
  files: PlaylistAudioFile[] = [],
) {
  const audio = selectedId ? selected : files.find(file => file.file_url === legacyUrl);
  return {
    title: `${title} — ${audio?.file_name || 'Audio'}`,
    url: selectedId ? audio?.file_url || null : audio?.file_url || legacyUrl || null,
  };
}
