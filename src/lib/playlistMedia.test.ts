import { describe, it, expect } from 'vitest';
import { parseVideoSource, playlistInsertColumns, resolvePlaylistAudio } from './playlistMedia';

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
  it('keeps both lesson audios distinct', () => {
    expect(playlistInsertColumns({ mediaKind: 'audio', lessonId: 'l', audioFileId: 'clearing' }))
      .toEqual({ media_kind: 'audio', lesson_id: 'l', lesson_audio_file_id: 'clearing' });
    expect(playlistInsertColumns({ mediaKind: 'audio', lessonId: 'l', audioFileId: 'teaching' }).lesson_audio_file_id)
      .toBe('teaching');
  });
});

describe('resolvePlaylistAudio', () => {
  const teaching = { file_url: 'teaching.mp3', file_name: 'The Teaching' };
  const clearing = { file_url: 'clearing.mp3', file_name: 'The Energy Clearing' };
  it('plays the selected second audio and appends its name', () => {
    expect(resolvePlaylistAudio('Clearing Entities', 'second', clearing, teaching.file_url))
      .toEqual({ title: 'Clearing Entities — The Energy Clearing', url: 'clearing.mp3' });
  });
  it('does not play the first audio if the selected recording is unavailable', () => {
    expect(resolvePlaylistAudio('Clearing Entities', 'second', null, teaching.file_url).url).toBeNull();
  });
  it('names old main-audio entries without guessing a different recording', () => {
    expect(resolvePlaylistAudio('Clearing Entities', null, null, teaching.file_url, [teaching, clearing]))
      .toEqual({ title: 'Clearing Entities — The Teaching', url: 'teaching.mp3' });
  });
});
