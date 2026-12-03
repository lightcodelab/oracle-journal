import { describe, expect, it } from 'vitest';
import { getCardGuidedAudio, guidedAudioDescription } from './cardGuidedAudio';

describe('Sacred Rewrite clearing audio', () => {
  it('includes one distinct recording for every card number across both uploaded batches', () => {
    const assets = import.meta.glob('../assets/sacred-rewrite-audio/*.mp3.asset.json', { eager: true, import: 'default' });
    const numbers = Object.keys(assets).map(path => Number(path.match(/clearing-(\d+)\.mp3/)?.[1])).sort((a, b) => a - b);
    expect(numbers).toEqual(Array.from({ length: 63 }, (_, i) => i + 1));
    const pointers = Object.values(assets) as { url: string; size: number; content_type: string }[];
    expect(new Set(pointers.map(asset => asset.url)).size).toBe(63);
    expect(pointers.every(asset => asset.size > 0 && asset.content_type === 'audio/mpeg')).toBe(true);
  });
  it('resolves the selected card clearing without falling back to another recording', () => {
    expect(getCardGuidedAudio({ guided_audio_url: '/__l5e/assets-v1/card-2/clearing-02.mp3', guided_audio_name: 'The Hollow Echo' }))
      .toEqual({ url: '/__l5e/assets-v1/card-2/clearing-02.mp3', name: 'The Hollow Echo' });
    expect(getCardGuidedAudio({}).url).toBe('');
  });
  it('does not show the replacement placeholder once a player is present', () => {
    expect(guidedAudioDescription('[Replace with the relevant audio file once it is provided. This will require an audio player.]')).toBe('');
    expect(guidedAudioDescription('Settle into your body.')).toBe('Settle into your body.');
  });
  it('rejects unsafe audio URLs', () => {
    expect(getCardGuidedAudio({ guided_audio_url: 'javascript:alert(1)' }).url).toBe('');
  });
});