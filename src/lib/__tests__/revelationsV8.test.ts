import { describe,it,expect } from 'vitest';
import { revelationsDraft } from '../revelationsPageDraft';
import { resizeRow } from '../revelationsPageBuilder';

describe('Revelations v8 offer and editing rules',()=>{
 it('keeps checkout unconfigured rather than sending a paid offer into the free signup',()=>{
  const buttons=revelationsDraft.rows.flatMap(r=>[...r.before,...r.cells.flat(),...r.after]).filter(b=>b.type==='button');
  expect(buttons.length).toBeGreaterThan(0);
  expect(buttons.every(b=>b.href==='')).toBe(true);
 });
 it('keeps testimonials hidden until supplied',()=>{
  expect(revelationsDraft.rows.find(r=>r.id==='v8-section-14')?.hidden).toBe(true);
 });
 it('keeps all eight exhibits when changing the number of columns',()=>{
  const exhibits=revelationsDraft.rows.find(r=>r.id==='v8-section-4');
  if(!exhibits)throw new Error('Missing exhibits');
  expect(resizeRow(exhibits,2).cells.flat().map(b=>b.id)).toEqual(exhibits.cells.flat().map(b=>b.id));
 });
 it('keeps only sections 15 and 18 dark',()=>{
  expect(revelationsDraft.rows.filter(r=>r.tone==='dark').map(r=>r.id)).toEqual(['v8-section-15','v8-section-18']);
 });
});