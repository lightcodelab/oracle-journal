import { useRef, useState } from 'react';
import { Upload, Download, Loader2, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getCardGuidedAudio } from '@/lib/cardGuidedAudio';

export default function CardGuidedAudioEditor({ cardId, sections, disabled, onChange }: {
  cardId: string;
  sections: Record<string, unknown>;
  disabled?: boolean;
  onChange: (url: string, name: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();
  const audio = getCardGuidedAudio(sections);

  const upload = async (file: File) => {
    setUploading(true);
    try {
      const extension = file.name.split('.').pop()?.toLowerCase();
      if (!extension || !['mp3', 'm4a', 'wav', 'ogg', 'aac'].includes(extension)) throw new Error('Please choose an audio file.');
      const path = `card-clearings/${cardId}/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from('content-main-media').upload(path, file);
      if (error) throw error;
      const url = supabase.storage.from('content-main-media').getPublicUrl(path).data.publicUrl;
      onChange(url, file.name.replace(/\.[^.]+$/, ''));
      toast({ title: 'Audio uploaded', description: 'Press Save Changes to keep it.' });
    } catch (error) {
      toast({ title: 'Audio upload failed', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally { setUploading(false); }
  };

  const download = async () => {
    setDownloading(true);
    try {
      const response = await fetch(audio.url);
      if (!response.ok) throw new Error('The audio could not be downloaded.');
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = url;
      const extension = audio.url.split('?')[0].split('.').pop() || 'mp3';
      link.download = `${audio.name.replace(/[\\/:*?"<>|]/g, '-')}.${extension}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (error) {
      toast({ title: 'Download failed', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally { setDownloading(false); }
  };

  return <div className="space-y-3 border-t border-border pt-5">
    <Label>Guided Audio Journey — Clearing file</Label>
    {audio.url && <>
      <Input aria-label="Clearing audio name" value={audio.name} disabled={disabled || uploading} onChange={e => onChange(audio.url, e.target.value)} />
      <audio key={audio.url} aria-label="Preview clearing audio" controls preload="metadata" src={audio.url} className="w-full" />
    </>}
    <input ref={input} type="file" accept=".mp3,.m4a,.wav,.ogg,.aac" className="hidden" aria-label="Upload clearing audio" onChange={e => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (file) void upload(file);
    }} />
    <div className="flex flex-wrap gap-2">
      <Button type="button" variant="outline" disabled={disabled || uploading} onClick={() => input.current?.click()}>
        {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
        {audio.url ? 'Replace audio' : 'Upload audio'}
      </Button>
      {audio.url && <>
        <Button type="button" variant="outline" disabled={downloading} onClick={download}><Download className="w-4 h-4 mr-2" />Download audio</Button>
        <Button type="button" variant="ghost" disabled={disabled || uploading} onClick={() => onChange('', '')}><X className="w-4 h-4 mr-2" />Remove audio</Button>
      </>}
    </div>
  </div>;
}