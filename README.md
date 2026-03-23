# Realtime Map

A frontend application for tracking moving objects on a Leaflet map in real time.

The project includes:

- a React + TypeScript client
- a mock Express + Socket.IO server
- playback data loaded from JSON
- key-based login flow on the frontend
- object lifecycle handling for active, lost, and removed objects

## Tech Stack

- TypeScript
- React
- MobX
- Material UI
- Leaflet / React Leaflet
- Socket.IO
- Express

## Features

- Displays real-time objects on a map
- Each object has:
  - a unique identifier
  - coordinates
  - movement direction
- Supports large numbers of objects on screen
- Uses canvas rendering in Leaflet for better map performance
- Marks objects as inactive when updates stop arriving
- Removes inactive objects after a configured timeout
- Uses a simple key-based authentication form before opening the map page
- Streams mock playback data from a local Socket.IO server

## Project Structure

```text
client/   React application
server/   Mock API + Socket.IO server
server/data/map-objects.json   Playback dataset
```

## How It Works

### Client

The client:

- authenticates the user by sending a key to `POST /auth`
- opens a Socket.IO connection to receive object updates
- stores objects in a MobX store
- renders objects on a Leaflet map
- throttles incoming updates before writing them into the store
- periodically checks for stale objects and changes their status

### Server

The server:

- exposes `POST /auth`
- validates the provided key against `AUTH_KEY`
- loads playback data from `server/data/map-objects.json`
- emits object chunks over Socket.IO using the `data` event

## Authentication

The UI is protected by a login form. The entered key is validated through the mock backend.

If authentication succeeds:

- the key is stored in local storage
- the user is redirected to the map page

If authentication fails:

- an error is shown in the form

For local testing, use this API key to log in:

`8a642ab6-8478-4604-8cf0-170ee3924e2d`

## Object Lifecycle

Each tracked object is stored with a last update timestamp and active state.

Current behavior:

- active: the server is still sending updates
- lost/inactive: no updates were received for the configured deactivate interval
- removed: an inactive object is deleted after the configured remove interval

## Runtime Configuration

### Client `.env`

`client/.env`

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URI=http://localhost:3000
VITE_MAP_OBJECTS_DEACTIVATE_INTERVAL_MS=10000
VITE_MAP_OBJECTS_REMOVE_INTERVAL_MS=50000
VITE_SOCKET_THROTTLE_DELAY_MS=100
```

### Server `.env`

`server/.env`

```env
PORT=3000
AUTH_KEY=8a642ab6-8478-4604-8cf0-170ee3924e2d
PLAYBACK_FILE=map-objects.json
```

### URL Query Params

The client currently supports overriding object lifecycle timings through URL query params:

- `deactivateInterval`
- `removeInterval`

Example:

```text
/map?deactivateInterval=15000&removeInterval=300000
```

## Installation

Install all required dependencies from the repository root:

```bash
npm run install:all
```

## Running the Project

### 1. Start the mock server

```bash
cd server
npm run dev
```

The server starts on `http://localhost:3000` by default.

### 2. Start the client

```bash
cd client
npm run dev
```

The Vite dev server will print the local frontend URL in the terminal.

## Build

### Client

```bash
cd client
npm run build
```

Output:

- `client/dist`

### Server

```bash
cd server
npm run build
```

Output:

- `server/dist`

## Notes About Node.js

The client uses Vite 8, which requires a modern Node.js version.

Use Node.js:

- `20.19+`, or
- `22.12+`

## Main Scripts

### Root

The root `package.json` currently contains:

```bash
npm run install:all
npm run dev
npm run build
npm run lint
```

### Server

```bash
cd server
npm run dev
npm run build
npm run start
```

### Client

```bash
cd client
npm run dev
npm run build
npm run preview
```

## Mock Data

Playback data is stored in:

- `server/data/map-objects.json`

The mock server reads this file and emits chunks of objects over Socket.IO on a timer.

## Deliverables

This repository contains the parts typically expected from the test task:

- source code
- frontend build output
- mock server

If needed, the project can be extended with:

- a root-level setup guide
- `.env.example` files
- a production deployment guide
