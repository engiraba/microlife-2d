import { describe, it, expect } from 'vitest';
import work from '../src/minigames/work.js';

describe('minigames API', () => {
  it('work.start returns a Promise-like (resolves result)', async () => {
    // we call init with a minimal mock scene (has events and time)
    const mockScene = { add: { rectangle: ()=>({destroy:()=>{}}), text: ()=>({destroy:()=>{}}) }, events: { on: ()=>{}, off: ()=>{} }, time: { delayedCall: ()=>{} }, scale: { width: 800, height: 600 }, input: { keyboard: { addKey: ()=>({ on: ()=>{}, destroy: ()=>{} }) }}, game: { loop: { delta: 16 } } };
    await work.init({ scene: mockScene, gm: {} });
    const p = work.start({});
    expect(p.then).toBeDefined();
  });
});