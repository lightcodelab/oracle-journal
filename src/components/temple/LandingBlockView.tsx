import { type CSSProperties } from 'react';
import DOMPurify from 'dompurify';
import { Eye, FolderOpen, Flame, Lamp, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AdminEditableImage } from '@/components/admin/AdminEditableImage';
import { LandingBlockTools } from '@/components/admin/LandingPageEditor';
import { safePageUrl, type LandingPage, type PageBlock } from '@/lib/revelationsPageBuilder';

export const colourToHsl = (hex: string) => {
 const r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
 const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;
 let h=0;if(d){if(max===r)h=((g-b)/d+(g<b?6:0))*60;else if(max===g)h=((b-r)/d+2)*60;else h=((r-g)/d+4)*60;}
 const s=d===0?0:d/(1-Math.abs(2*l-1));return `${h.toFixed(2)} ${(s*100).toFixed(2)}% ${(l*100).toFixed(2)}%`;
};
const sanitise=(html:string)=>DOMPurify.sanitize(html,{ADD_ATTR:['style'],FORBID_TAGS:['script','iframe','form','input'],FORBID_ATTR:['onerror','onclick']});
const icons={eye:Eye,folder:FolderOpen,flame:Flame,lantern:Lamp,waves:Waves};
export function LandingBlockView({block,page,editing,isAdmin,onChange,onRemove,onMove,first,last}: {block:PageBlock;page:LandingPage;editing:boolean;isAdmin:boolean;onChange:(block:PageBlock)=>void;onRemove:()=>void;onMove:(d:number)=>void;first:boolean;last:boolean}) {
 const Icon=block.icon==='none'?null:icons[block.icon];
 const style={'--element-text':block.colour?colourToHsl(block.colour):undefined,'--element-bg':block.background?colourToHsl(block.background):undefined} as CSSProperties;
 const rich=<div className="landing-rich-text" dangerouslySetInnerHTML={{__html:sanitise(block.html)}}/>;
 return <div className={`landing-element landing-size-${block.size} landing-element-${block.type} landing-appearance-${block.appearance}`} style={style}>
  {editing&&isAdmin&&<LandingBlockTools block={block} page={page} first={first} last={last} onChange={onChange} onRemove={onRemove} onMove={onMove}/>}
  {Icon&&<Icon className="landing-line-icon" aria-hidden="true"/>}
  {block.type==='image'?<AdminEditableImage src={block.src} alt={block.alt} width={1024} height={1280} loading="lazy" className={`landing-inline-image landing-fit-${block.fit}`} wrapperClassName={block.src?undefined:'landing-image-placeholder'} emptyContent={rich} pencilAlwaysVisible={editing} onSave={isAdmin?async src=>onChange({...block,src}):undefined}/>:block.type==='button'?(safePageUrl(block.href)?<Button asChild className="landing-cta"><a href={block.href}>{rich}</a></Button>:<Button className="landing-cta" disabled>{rich}</Button>):block.type==='faq'?<Accordion type="single" collapsible defaultValue={first?block.id:undefined}><AccordionItem value={block.id}><AccordionTrigger><span dangerouslySetInnerHTML={{__html:sanitise(block.title)}}/></AccordionTrigger><AccordionContent>{rich}</AccordionContent></AccordionItem></Accordion>:rich}
 </div>;
}