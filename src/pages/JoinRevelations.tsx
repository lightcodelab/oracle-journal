import { useEffect, useState, type CSSProperties } from 'react';
import { Loader2, Pencil, Save, Eye, Undo2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
import { useToast } from '@/hooks/use-toast';
import { AdminEditableImage } from '@/components/admin/AdminEditableImage';
import { LandingBlockView, colourToHsl } from '@/components/temple/LandingBlockView';
import { AddLandingBlock, AddLandingRow, LandingPalette, LandingRowTools } from '@/components/admin/LandingPageEditor';
import { landingPageSchema, pageRowSchema, newBlock, type LandingPage, type PageBlock, type PageRow } from '@/lib/revelationsPageBuilder';
import { revelationsDraft } from '@/lib/revelationsPageDraft';
import '@/styles/revelations-landing.css';

export default function JoinRevelations() {
 const { isAdmin } = useAuth(); const { toast } = useToast();
 const [page,setPage] = useState<LandingPage>(revelationsDraft);
 const [saved,setSaved] = useState<LandingPage>(revelationsDraft);
 const [revision,setRevision] = useState<number | null>(null);
 const [loading,setLoading] = useState(true); const [loadError,setLoadError]=useState(false);
 const [editing,setEditing] = useState(false); const [saving,setSaving] = useState(false);
 const [heroVisible,setHeroVisible]=useState(true);
 useEffect(()=>{const link=document.createElement('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;1,400&family=Pinyon+Script&display=swap';document.head.appendChild(link);return()=>link.remove();},[]);
 useEffect(()=>{const target=document.getElementById(page.rows[0]?.id);if(!target)return;const observer=new IntersectionObserver(([entry])=>setHeroVisible(entry.isIntersecting));observer.observe(target);return()=>observer.disconnect();},[page.rows]);
 const dirty=JSON.stringify(page)!==JSON.stringify(saved);
 useEffect(() => { let active=true; void supabase.from('editable_landing_pages').select('content,revision').eq('slug','join-revelations').maybeSingle().then(({data,error}) => {
  if(!active)return;
  if(error) { setLoadError(true); toast({title:'Saved page could not be loaded',description:'The draft is shown. Reload before making changes.',variant:'destructive'}); }
  if(data) { const parsed=landingPageSchema.safeParse(data.content); if(parsed.success) { const current=parsed.data.designVersion===8||parsed.data.rows.some(r=>r.id==='v8-section-1')?{...parsed.data,designVersion:8}:revelationsDraft;setPage(current);setSaved(parsed.data);setRevision(data.revision); } else setLoadError(true); }
  setLoading(false);
 }); return()=>{active=false;}; },[toast]);
 useEffect(()=> { const handler=(e:BeforeUnloadEvent)=>{if(dirty){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',handler);return()=>window.removeEventListener('beforeunload',handler); },[dirty]);
 const save=async()=> {
  if(!isAdmin || loading || loadError)return;
  const parsed=landingPageSchema.safeParse(page); if(!parsed.success){toast({title:'Check the page settings',description:parsed.error.issues[0]?.message,variant:'destructive'});return;}
  setSaving(true);
  try {
   const content=JSON.parse(JSON.stringify(parsed.data)) as Json;
   const result=revision===null ? await supabase.from('editable_landing_pages').insert({slug:'join-revelations',content}).select('revision').single() : await supabase.from('editable_landing_pages').update({content}).eq('slug','join-revelations').eq('revision',revision).select('revision').maybeSingle();
   if(result.error)throw result.error;
   if(!result.data)throw new Error('Another admin has changed this page. Reload before saving to avoid overwriting their work.');
   setRevision(result.data.revision);setSaved(parsed.data);toast({title:'Page saved',description:'Your changes are now visible to visitors.'});
  }catch(error){toast({title:'Page not saved',description:error instanceof Error?error.message:'Please try again.',variant:'destructive'});}finally{setSaving(false);}
 };
 const updateRow=(id:string,patch:Partial<PageRow>)=>setPage(p=>({...p,rows:p.rows.map(r=>r.id===id?{...r,...patch}:r)}));
 const updateCell=(row:PageRow,index:number,blocks:PageBlock[])=>updateRow(row.id,{cells:row.cells.map((cell,i)=>i===index?blocks:cell)});
 const paletteStyle=Object.fromEntries(Object.entries(page.palette).map(([k,v])=>[`--landing-${k.replace(/[A-Z]/g,m=>`-${m.toLowerCase()}`)}`,colourToHsl(v)])) as CSSProperties;
 return <div className="revelations-landing" style={paletteStyle}>
  {isAdmin && <div className="admin-theme sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background p-3 text-foreground"><span className="text-sm">Join Revelations{dirty?' · Unsaved changes':''}</span><div className="flex gap-2"><LandingPalette page={page} onChange={setPage}/><Button variant="outline" size="icon" title="Discard unsaved changes" aria-label="Discard unsaved changes" disabled={!dirty||saving} onClick={()=>{if(window.confirm('Discard your unsaved page changes?'))setPage(saved);}}><Undo2 className="h-4 w-4"/></Button><Button variant="outline" disabled={loading||loadError} onClick={()=>setEditing(!editing)}>{editing?<Eye className="mr-2 h-4 w-4"/>:<Pencil className="mr-2 h-4 w-4"/>}{editing?'Preview':'Edit page'}</Button><Button disabled={saving||loading||loadError} onClick={()=>void save()}>{saving?<Loader2 className="mr-2 h-4 w-4 animate-spin"/>:<Save className="mr-2 h-4 w-4"/>}Save page</Button></div></div>}
  {page.rows.map((row,index)=> {
   if(row.hidden&&!editing)return null;
   const style={'--row-bg':colourToHsl(row.background||page.palette[row.tone]),'--row-text':colourToHsl(row.colour||(row.tone==='dark'?page.palette.paper:page.palette.ink)),'--row-padding':`${row.padding}px`,'--row-overlay':row.overlay} as CSSProperties;
   return <section id={row.id} key={row.id} data-row-name={row.name} data-hidden={row.hidden} className={`landing-row landing-${row.layout} landing-align-${row.align}`} style={style}>
    {editing&&isAdmin&&<LandingRowTools page={page} row={row} index={index} onChange={setPage}/>}
    <div className="landing-row-body">
     {row.backgroundImage&&<div className="landing-backdrop"><AdminEditableImage src={row.backgroundImage} alt={`${row.name} background`} width={1920} height={1024} loading={row.layout==='hero'?'eager':'lazy'} wrapperClassName="h-full w-full" className="h-full w-full object-cover" pencilAlwaysVisible={editing} onSave={isAdmin?async src=>updateRow(row.id,{backgroundImage:src}):undefined}/><div className="landing-photo-shade"/></div>}
     {(() => {
      const renderBlocks=(blocks:PageBlock[],change:(next:PageBlock[])=>void)=>blocks.map((block,blockIndex)=><LandingBlockView key={block.id} block={block} page={page} editing={editing} isAdmin={isAdmin} first={blockIndex===0} last={blockIndex===blocks.length-1} onChange={next=>change(blocks.map(b=>b.id===block.id?next:b))} onRemove={()=>change(blocks.filter(b=>b.id!==block.id))} onMove={d=>{const next=[...blocks];[next[blockIndex],next[blockIndex+d]]=[next[blockIndex+d],next[blockIndex]];change(next);}}/>);
      const group=(key:'before'|'after'|'between')=><div className={`landing-${key}`}>{renderBlocks(row[key],blocks=>updateRow(row.id,{[key]:blocks}))}{editing&&isAdmin&&<AddLandingBlock onAdd={block=>updateRow(row.id,{[key]:[...row[key],block]})}/>}</div>;
      return <>{group('before')}<div className={`landing-content landing-columns-${row.columns}`}>
       {row.cells.map((cell,cellIndex)=><div className={cellIndex===row.splitAfter&&row.splitAfter>0?'landing-cell-with-divider':'landing-cell'} key={cellIndex}>
        {cellIndex===row.splitAfter&&row.splitAfter>0&&group('between')}
        {renderBlocks(cell,blocks=>updateCell(row,cellIndex,blocks))}
        {editing&&isAdmin&&<AddLandingBlock onAdd={block=>updateCell(row,cellIndex,[...cell,block])}/>}
       </div>)}
      </div>{group('after')}</>;
     })()}
    </div>
   </section>;
  })}
  {!heroVisible&&!editing&&<div className="landing-mobile-sticky">{(() => {const block=page.rows.flatMap(r=>[...r.before,...r.cells.flat(),...r.after]).find(b=>b.type==='button');return block?<LandingBlockView block={block} page={page} editing={false} isAdmin={isAdmin} first last onChange={()=>{}} onRemove={()=>{}} onMove={()=>{}}/>:null;})()}</div>}
  {editing&&isAdmin&&<div className="admin-theme flex justify-center bg-background p-8"><AddLandingRow onAdd={()=>setPage(p=>({...p,rows:[...p.rows,pageRowSchema.parse({id:crypto.randomUUID(),name:'New section',columns:1,cells:[[newBlock('text')]]})]}))}/></div>}
 </div>;
}