import { supabase } from "@/integrations/supabase/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { REGULATION_RESPONSES, SETTLING_QUESTIONS, type RegulationPractice } from "@/lib/regulationResponses";

function Practice({ label, p }: { label: string; p: RegulationPractice }) {
  return (
    <div className="space-y-2 rounded-md border border-primary/40 bg-card p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">{label}</p>
      <p className="font-serif text-lg">{p.title}</p>
      {p.kind === "vimeo" ? (
        <div className="aspect-video w-full overflow-hidden rounded">
          <iframe src={`https://player.vimeo.com/video/${p.vimeoId}`} title={p.title} className="h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div>
      ) : (
        <audio controls preload="metadata" className="w-full" src={supabase.storage.from(p.bucket!).getPublicUrl(p.path!).data.publicUrl} />
      )}
    </div>
  );
}

export function RegulationResponsePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const r = REGULATION_RESPONSES.find(x => x.key === value);
  return (
    <div className="space-y-5">
      <ul className="list-disc space-y-1 pl-6">{SETTLING_QUESTIONS.map(q => <li key={q}>{q}</li>)}</ul>
      <div className="space-y-2">
        <label htmlFor="revelations-response" className="block font-serif">I most feel like</label>
        <Select value={value || undefined} onValueChange={onChange}>
          <SelectTrigger id="revelations-response" className="h-auto min-h-10 border-2 border-primary/50 text-left whitespace-normal"><SelectValue placeholder="Choose what feels closest…" /></SelectTrigger>
          <SelectContent>{REGULATION_RESPONSES.map(o => <SelectItem key={o.key} value={o.key} className="whitespace-normal">{o.option}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      {r && (
        <div className="space-y-4">
          <h3 className="font-serif text-xl text-primary">You tend towards {r.name} response</h3>
          <div><p className="font-semibold">What's happening in your body:</p><p>{r.body}</p></div>
          <div><p className="font-semibold">What you need:</p><p>{r.need}</p></div>
          <div className="grid gap-3 sm:grid-cols-2"><Practice label="Short" p={r.short} /><Practice label="Long" p={r.long} /></div>
          <div><p className="font-semibold">Other good practices for {r.name.charAt(0) + r.name.slice(1).toLowerCase()}:</p>
            <ul className="list-disc space-y-1 pl-6">{r.others.map(o => <li key={o}>{o}</li>)}</ul></div>
        </div>
      )}
    </div>
  );
}
