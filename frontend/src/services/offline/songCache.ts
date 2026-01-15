import { openDB } from 'idb';
import type { Song } from '../api/songsApi';

const DB_NAME = 'guitar-pwa-db';
const STORE_NAME = 'songs';

const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORE_NAME)) {
      db.createObjectStore(STORE_NAME, { keyPath: 'id' });
    }
  }
});

export async function cacheSongs(songs: Song[]): Promise<void> {
  const db = await dbPromise;
  const tx = db.transaction(STORE_NAME, 'readwrite');
  songs.forEach((song) => {
    tx.store.put(song);
  });
  await tx.done;
}

export async function getCachedSongs(): Promise<Song[]> {
  const db = await dbPromise;
  return db.getAll(STORE_NAME);
}

export async function getCachedSong(id: number): Promise<Song | undefined> {
  const db = await dbPromise;
  return db.get(STORE_NAME, id);
}
