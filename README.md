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

### 1) Подготовка PostgreSQL через Docker

```powershell
# Запускаем контейнер PostgreSQL
# (после первого запуска база guitar_pwa будет создаваться автоматически)
docker run --name guitar-pwa-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=guitar_pwa -p 5432:5432 -d postgres:16
```

Если контейнер уже создан, запускайте его так:

```powershell
docker start guitar-pwa-postgres
```

### 2) Backend (NestJS + TypeORM)

```powershell
cd backend
npm install
npm run start:dev
```

По умолчанию backend ожидает PostgreSQL по адресу `localhost:5432` с логином/паролем `postgres/postgres` и БД `guitar_pwa`.
При необходимости задайте переменные окружения:

```powershell
$env:DB_HOST="localhost"
$env:DB_PORT="5432"
$env:DB_USER="postgres"
$env:DB_PASSWORD="postgres"
$env:DB_NAME="guitar_pwa"
```

Backend будет доступен по адресу `http://localhost:3000`.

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
