export type SongSegment = {
  text: string;
  chord?: string;
  position: number;
};

export type ParsedLine = {
  segments: SongSegment[];
};

export type ParsedSong = {
  lines: ParsedLine[];
};

export function parseSongText(text: string): ParsedSong {
  const lines = text.split('\n');
  let globalOffset = 0;

  const parsedLines = lines.map((line) => {
    const segments: SongSegment[] = [];
    const chordRegex = /\[([^\]]+)\]/g;
    let match: RegExpExecArray | null;
    let cursor = 0;

    while ((match = chordRegex.exec(line)) !== null) {
      const chordStart = match.index;
      const chordEnd = chordRegex.lastIndex;
      const beforeText = line.slice(cursor, chordStart);

      if (beforeText.length > 0) {
        segments.push({
          text: beforeText,
          position: globalOffset + cursor
        });
      }

      const nextMatch = chordRegex.exec(line);
      const nextIndex = nextMatch ? nextMatch.index : line.length;
      const lyricText = line.slice(chordEnd, nextIndex);

      segments.push({
        text: lyricText,
        chord: match[1],
        position: globalOffset + chordEnd
      });

      cursor = nextIndex;

      if (nextMatch) {
        chordRegex.lastIndex = nextMatch.index;
      }
    }

    if (cursor < line.length) {
      segments.push({
        text: line.slice(cursor),
        position: globalOffset + cursor
      });
    }

    globalOffset += line.length + 1;
    return { segments };
  });

  return { lines: parsedLines };
}
