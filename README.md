# Realtime Map

Small test project for displaying moving objects on a Leaflet map in real time.

Stack:

- React
- TypeScript
- MobX
- Material UI
- Leaflet
- Express
- Socket.IO

Project structure:

- `client` — frontend
- `server` — mock backend
- `server/data/map-objects.json` — playback data

## Run locally

Install dependencies from the project root:

```bash
npm run install:all
```

Start both parts:

```bash
npm run dev
```

Or separately:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

Default local URLs:

- frontend: `http://localhost:5173`
- backend: `http://localhost:3000`

## Login

API key for local login:

`8a642ab6-8478-4604-8cf0-170ee3924e2d`

## Useful query params

To test deactivation/removal without waiting 5 minutes, you can override intervals through URL params:

```text
/map?deactivateInterval=2000&removeInterval=4000
```

Local example:

```text
http://localhost:5173/map?deactivateInterval=2000&removeInterval=4000
```

## Build

Build everything from the root:

```bash
npm run build
```

Or separately:

```bash
cd client
npm run build
```

```bash
cd server
npm run build
```

Build output:

- `client/dist`
- `server/dist`

## Env

Frontend uses `client/.env`, backend uses `server/.env`.

Current local frontend config:

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URI=http://localhost:3000
VITE_MAP_OBJECTS_DEACTIVATE_INTERVAL_MS=10000
VITE_MAP_OBJECTS_REMOVE_INTERVAL_MS=300000
VITE_SOCKET_THROTTLE_DELAY_MS=100
```

Current server config:

```env
PORT=3000
AUTH_KEY=8a642ab6-8478-4604-8cf0-170ee3924e2d
PLAYBACK_FILE=map-objects.json
```
