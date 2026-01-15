import { describe, expect, it } from 'vitest';
import { transposeTextWithChords } from './transposeTextWithChords';

describe('transposeTextWithChords', () => {
  it('transposes chords within brackets', () => {
    const text = '[C]Hello [G]world';
    expect(transposeTextWithChords(text, 2)).toBe('[D]Hello [A]world');
  });

  it('supports minors and slash chords', () => {
    const text = '[Am]Test [D/F#]line';
    expect(transposeTextWithChords(text, -2)).toBe('[Gm]Test [C/E]line');
  });

  it('supports flats', () => {
    const text = '[Bb]Song';
    expect(transposeTextWithChords(text, 1)).toBe('[B]Song');
  });
});
