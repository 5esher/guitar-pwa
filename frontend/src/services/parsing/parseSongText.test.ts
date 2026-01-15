import { describe, expect, it } from 'vitest';
import { parseSongText } from './parseSongText';

describe('parseSongText', () => {
  it('splits lines into segments with global positions', () => {
    const text = '[C]Hello [G]world\nPlain line';
    const parsed = parseSongText(text);

    expect(parsed.lines).toHaveLength(2);
    expect(parsed.lines[0].segments).toEqual([
      { text: 'Hello ', chord: 'C', position: 3 },
      { text: 'world', chord: 'G', position: 12 }
    ]);
    expect(parsed.lines[1].segments).toEqual([
      { text: 'Plain line', position: 20 }
    ]);
  });
});
