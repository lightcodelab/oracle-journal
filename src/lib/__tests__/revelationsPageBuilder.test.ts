import { describe, it, expect } from 'vitest';
import { landingPageSchema, pageRowSchema, pageBlockSchema, resizeRow, removeRow, safePageUrl } from '../revelationsPageBuilder';

const block = (id: string) => pageBlockSchema.parse({id,type:'text',html:`<p>${id}</p>`});
const row = pageRowSchema.parse({ id:'row-1',name:'Sample',columns:3,cells:[[block('a')],[block('b')],[block('c')]] });
const page = landingPageSchema.parse({version:1,palette:{light:'#ffffff',dark:'#111111',soft:'#eeeeee',ink:'#222222',paper:'#ffffff',accent:'#ad8330',accentText:'#ffffff',border:'#dddddd'},rows:[row]});
describe('Revelations page editing rules',()=>{
 it('supports 1 to 6 columns and preserves every element when reducing them',()=>{
  expect(resizeRow(row,1).cells[0].map(b=>b.id)).toEqual(['a','b','c']);
  expect(resizeRow(row,4).cells).toHaveLength(4);
  expect(resizeRow(row,5).cells).toHaveLength(5);
  expect(()=>resizeRow(row,0)).toThrow();expect(()=>resizeRow(row,7)).toThrow();
 });
 it('does not remove a row until the secondary confirmation is accepted',()=>{
  expect(removeRow(page,'row-1',false).rows).toHaveLength(1);
  expect(removeRow(page,'row-1',true).rows).toHaveLength(0);
 });
 it('accepts colour-picker values and rejects injected colour expressions',()=>{
  expect(landingPageSchema.safeParse(page).success).toBe(true);
  expect(landingPageSchema.safeParse({...page,palette:{...page.palette,accent:'url(javascript:evil)'}}).success).toBe(false);
 });
 it('blocks unsafe button destinations',()=>{
  expect(safePageUrl('/free-reading')).toBe(true);
  expect(safePageUrl('javascript:alert(1)')).toBe(false);
  expect(safePageUrl('//untrusted.example')).toBe(false);
 });
});