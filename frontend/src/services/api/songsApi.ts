import { cacheSongs, getCachedSong, getCachedSongs } from '../offline/songCache';

export type Song = {
  id: number;
  title: string;
  author: string;
  originalKey: string;
  bpm?: number | null;
  textWithChords: string;
};

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export async function fetchSongs(): Promise<Song[]> {
  try {
    const response = await fetch(`${API_BASE}/songs`);
    if (!response.ok) {
      throw new Error('Failed to load songs');
    }
    const songs = (await response.json()) as Song[];
    await cacheSongs(songs);
    return songs;
  } catch (error) {
    const cached = await getCachedSongs();
    if (cached.length > 0) {
      return cached;
    }
    throw error;
  }
}

export async function fetchSong(id: number): Promise<Song> {
  try {
    const response = await fetch(`${API_BASE}/songs/${id}`);
    if (!response.ok) {
      throw new Error('Failed to load song');
    }
    const song = (await response.json()) as Song;
    await cacheSongs([song]);
    return song;
  } catch (error) {
    const cached = await getCachedSong(id);
    if (cached) {
      return cached;
    }
    throw error;
  }
}

export async function createSong(payload: Omit<Song, 'id'>): Promise<Song> {
  const response = await fetch(`${API_BASE}/songs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Failed to create song');
  }

  const song = (await response.json()) as Song;
  await cacheSongs([song]);
  return song;
}
