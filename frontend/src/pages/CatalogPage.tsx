import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchSongs, Song } from '../services/api/songsApi';

export default function CatalogPage() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSongs()
      .then(setSongs)
      .catch((err: Error) => setError(err.message));
  }, []);

  const filtered = useMemo(() => {
    const lowered = query.trim().toLowerCase();
    if (!lowered) {
      return songs;
    }
    return songs.filter((song) =>
      `${song.title} ${song.author}`.toLowerCase().includes(lowered)
    );
  }, [songs, query]);

  return (
    <main>
      <h1>Каталог песен</h1>
      <input
        placeholder="Поиск по названию или автору"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {error && <p>{error}</p>}
      {filtered.map((song) => (
        <div className="song-card" key={song.id}>
          <Link to={`/songs/${song.id}`}>{song.title}</Link>
          <div className="song-meta">{song.author}</div>
          <div className="song-meta">Оригинальная тональность: {song.originalKey}</div>
        </div>
      ))}
    </main>
  );
}
