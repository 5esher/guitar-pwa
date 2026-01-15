const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

const FLAT_TO_SHARP: Record<string, string> = {
  Db: 'C#',
  Eb: 'D#',
  Gb: 'F#',
  Ab: 'G#',
  Bb: 'A#'
};

function normalizeNote(note: string): string {
  return FLAT_TO_SHARP[note] ?? note;
}

function transposeNote(note: string, semitones: number): string {
  const normalized = normalizeNote(note);
  const index = NOTES.indexOf(normalized as (typeof NOTES)[number]);
  if (index === -1) {
    return note;
  }
  const newIndex = (index + semitones + NOTES.length) % NOTES.length;
  return NOTES[newIndex];
}

function transposeChord(chord: string, semitones: number): string {
  const match = chord.match(/^([A-G])([#b]?)(.*)$/);
  if (!match) {
    return chord;
  }
  const [, letter, accidental, rest] = match;
  const root = `${letter}${accidental}`;
  const newRoot = transposeNote(root, semitones);
  return `${newRoot}${rest}`;
}

export function transposeTextWithChords(text: string, semitones: number): string {
  return text.replace(/\[([^\]]+)\]/g, (fullMatch, chordText: string) => {
    const parts = chordText.split('/');
    const transposed = parts.map((part) => transposeChord(part, semitones));
    return `[${transposed.join('/')}]`;
  });
}
