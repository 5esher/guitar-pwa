import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import SongPage from './pages/SongPage';
import './styles.css';
import { registerServiceWorker } from './pwa/registerServiceWorker';

registerServiceWorker();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/songs/:id" element={<SongPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
