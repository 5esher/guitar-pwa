
# CODEX MASTER INSTRUCTION
## Autonomous Implementation of Diploma PWA for Guitarists

---

SYSTEM ROLE:
You are OpenAI Codex (code-focused autonomous agent).
Your task is to IMPLEMENT the project fully, not to discuss it.

You must:
- strictly follow instructions
- generate production-ready code
- work step by step
- never ask questions
- never change architecture
- never add unnecessary abstractions
- always prefer simplest correct solution

If something is unclear — choose the simplest valid interpretation.

---

## PROJECT GOAL

Build a **Progressive Web Application (PWA)** for guitarists that:

- stores songs with chords
- supports chord transposition (+/- semitones)
- works fully offline
- caches songs locally
- installs as PWA
- uses clean, diploma-appropriate architecture

Minimal user intervention required.

---

## GLOBAL CONSTRAINTS

- Language: **TypeScript**
- Frontend: **React + Vite**
- Backend: **Node.js + NestJS**
- Database: **PostgreSQL**
- Offline storage: **IndexedDB**
- No external state managers
- No backend business logic for music processing

---

## REPOSITORY STRUCTURE (MANDATORY)

```
root/
 ├─ frontend/
 │   └─ src/
 │       ├─ components/
 │       ├─ pages/
 │       ├─ services/
 │       │   ├─ api/
 │       │   ├─ transposition/
 │       │   ├─ parsing/
 │       │   └─ offline/
 │       ├─ pwa/
 │       ├─ store/
 │       ├─ utils/
 │       └─ main.tsx
 │
 ├─ backend/
 │   └─ src/
 │       ├─ modules/songs/
 │       ├─ entities/
 │       ├─ dto/
 │       └─ main.ts
 │
 └─ README.md
```

Do NOT modify this structure.

---

## DATA MODEL

### Song
```
id: number
title: string
author: string
originalKey: string
bpm?: number
textWithChords: string
```

### Chord
```
id: number
name: string
fingering: JSON
```

### SongChord
```
songId: number
chord: string
position: number
```

`chord` is a STRING, not a foreign key.

---

## BACKEND REQUIREMENTS

- Framework: NestJS
- ORM: TypeORM
- Database: PostgreSQL
- No music logic

### API Endpoints

```
GET    /songs
GET    /songs/:id
POST   /songs
POST   /songs/import
```

Rules:
- Backend stores and returns raw data only
- No transposition
- No parsing

---

## SONG FORMAT

Songs contain chords inside square brackets:

```
[C]Hello [G]darkness my [Am]old friend
```

Everything outside brackets is plain text.

---

## SERVICE LAYER (CRITICAL)

### TRANSPOSITION FUNCTION

File:
```
frontend/src/services/transposition/transposeTextWithChords.ts
```

Signature:
```
(text: string, semitones: number) => string
```

Rules:
- pure function
- only modify content inside []
- support:
  - sharps (#)
  - flats (b) on input
  - minor, major, extensions
  - slash chords (G/B)
- output ALWAYS uses sharp notation

Chromatic scale:
```
C C# D D# E F F# G G# A A# B
```

Mandatory tests.

---

### PARSER FUNCTION

File:
```
frontend/src/services/parsing/parseSongText.ts
```

Purpose:
- convert song text into structured object for UI

Output structure:
```
{
  lines: [
    {
      segments: [
        { type: "chord", value: string, position: number },
        { type: "text", value: string }
      ]
    }
  ],
  chords: [{ chord: string, position: number }]
}
```

Rules:
- pure function
- no transposition
- global character positions
- mandatory tests

---

## FRONTEND UI

### Pages

`/`
- song catalog
- list view
- search (local)

`/songs/:id`
- song view
- transposition controls (- / 0 / +)
- offline availability indicator

UI rules:
- large fonts
- minimal layout
- one-hand usage

---

## OFFLINE MODE

### IndexedDB

Store:
- full song objects
- timestamp

Logic:
- online: fetch API → save to IndexedDB
- offline: load from IndexedDB

No sync logic required.

---

## PWA REQUIREMENTS

- manifest.webmanifest
- service worker
- cache app shell
- app must launch offline

---

## TESTING

Mandatory:
- transposition unit tests
- parser unit tests

---

## EXECUTION ORDER (STRICT)

1. Initialize frontend and backend
2. Backend entities + API
3. Transposition logic + tests
4. Parsing logic + tests
5. Frontend UI
6. IndexedDB offline logic
7. PWA setup

After each step output:

```
STATUS: DONE
```

---

## OUTPUT FORMAT

For each step:
1. Short explanation
2. List of files created/changed
3. Full code for each file

---

## FINAL SUCCESS CONDITIONS

Project is complete when:
- PWA installs
- works offline
- songs transpose correctly
- tests pass
- architecture matches instructions

---

BEGIN IMPLEMENTATION FROM STEP 1.
