# Guitar PWA (Diploma Project)

Лёгкое PWA-приложение для гитаристов: каталог песен с аккордами, транспозиция, оффлайн-режим.

## Структура

```
root/
 ├─ frontend/
 ├─ backend/
 └─ README.md
```

## Запуск на Windows 11 (PowerShell)

### 1) PostgreSQL через Docker Compose (порт 5433)

```powershell
docker compose up -d
```

### 2) Backend (NestJS + TypeORM)

```powershell
cd backend
copy .env.example .env
npm install
npm run start:dev
```

Backend использует `.env` и по умолчанию подключается к PostgreSQL на `localhost:5433`.
API доступен по адресу `http://localhost:3000`.

Проверка:

```powershell
Invoke-WebRequest http://localhost:3000/songs
```

### 3) Frontend (Vite + React + TypeScript)

```powershell
cd frontend
npm install
npm run dev
```

Откройте `http://localhost:5173`.

## Тесты

```powershell
cd frontend
npm test
```

## API

- `GET /songs`
- `GET /songs/:id`
- `POST /songs`
- `POST /songs/import`

Пример тела запроса для создания/импорта:

```json
{
  "title": "My Song",
  "author": "Author",
  "originalKey": "C",
  "bpm": 90,
  "textWithChords": "[C]Hello [G]world"
}
```
