import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchSong, Song } from '../services/api/songsApi';
import { transposeTextWithChords } from '../services/transposition/transposeTextWithChords';

export default function SongPage() {
  const params = useParams();
  const songId = Number(params.id);
  const [song, setSong] = useState<Song | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [semitones, setSemitones] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (Number.isNaN(songId)) {
      setError('Некорректный идентификатор');
      return;
    }
    fetchSong(songId)
      .then(setSong)
      .catch((err: Error) => setError(err.message));
  }, [songId]);

  const transposedText = useMemo(() => {
    if (!song) {
      return '';
    }
    return transposeTextWithChords(song.textWithChords, semitones);
  }, [song, semitones]);

  if (error) {
    return (
      <main>
        <p>{error}</p>
        <Link to="/">Назад к каталогу</Link>
      </main>
    );
  }

  if (!song) {
    return (
      <main>
        <p>Загрузка...</p>
      </main>
    );
  }

  return (
    <main>
      <Link to="/">← Назад</Link>
      <h1>{song.title}</h1>
      <div className="song-meta">{song.author}</div>
      <div className="toolbar">
        <button
          className="button"
          onClick={() => setSemitones((value) => value - 1)}
        >
          -1
        </button>
        <button
          className="button"
          onClick={() => setSemitones((value) => value + 1)}
        >
          +1
        </button>
        <button
          className="button"
          onClick={() => setSemitones(0)}
          disabled={semitones === 0}
        >
          Сброс
        </button>
        <span className={`status-pill ${online ? '' : 'offline'}`}>
          {online ? 'Онлайн' : 'Оффлайн'}
        </span>
      </div>
      <div className="song-text">{transposedText}</div>
    </main>
  );
}
