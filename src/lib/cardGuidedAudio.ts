import { isGuidedAudioPlaceholder } from './guidedAudioTodo';

export function getCardGuidedAudio(sections: Record<string, unknown> | null | undefined) {
  const raw = typeof sections?.guided_audio_url === 'string' ? sections.guided_audio_url.trim() : '';
  const url = /^(https?:\/\/|\/(?!\/))/.test(raw) ? raw : '';
  const name = typeof sections?.guided_audio_name === 'string' ? sections.guided_audio_name : 'Clearing';
  return { url, name };
}

export function guidedAudioDescription(content: string | null | undefined) {
  return isGuidedAudioPlaceholder(content) ? '' : content || '';
}