import { describe, it, expect } from 'vitest';
import { parseVideoSource, playlistInsertColumns } from './playlistMedia';

describe('parseVideoSource', () => {
  it('reads Vimeo links and bare ids', () => {
    expect(parseVideoSource('https://vimeo.com/123456')).toEqual({ type: 'vimeo', id: '123456' });
    expect(parseVideoSource('https://player.vimeo.com/video/987')).toEqual({ type: 'vimeo', id: '987' });
    expect(parseVideoSource('555')).toEqual({ type: 'vimeo', id: '555' });
  });
  it('reads YouTube links', () => {
    expect(parseVideoSource('https://youtu.be/abc_12')).toEqual({ type: 'youtube', id: 'abc_12' });
  });
  it('reads video files and rejects empty values', () => {
    expect(parseVideoSource('https://x.com/a.mp4')).toEqual({ type: 'file', url: 'https://x.com/a.mp4' });
    expect(parseVideoSource('')).toBeNull();
  });
});

describe('playlistInsertColumns', () => {
  it('stores a card clearing separately from the card video', () => {
    expect(playlistInsertColumns({ mediaKind: 'audio', cardId: 'card-2' }))
      .toEqual({ media_kind: 'audio', card_id: 'card-2' });
  });
  it('keeps the exact audio chosen on a page', () => {
    expect(playlistInsertColumns({ mediaKind: 'audio', resourceId: 'r', audioFileId: 'a2' }))
      .toEqual({ media_kind: 'audio', resource_id: 'r', resource_audio_file_id: 'a2' });
  });
  it('stores videos without an audio file', () => {
    expect(playlistInsertColumns({ mediaKind: 'video', cardId: 'c', audioFileId: 'x' }))
      .toEqual({ media_kind: 'video', card_id: 'c' });
  });
});
