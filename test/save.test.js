import { describe, it, expect } from 'vitest';
import Save from '../src/utils/save.js';

describe('save util', () => {
  it('save/load roundtrip', () => {
    Save.save('__test_key', { a: 1 });
    const v = Save.load('__test_key');
    expect(v.a).toBe(1);
  });
});