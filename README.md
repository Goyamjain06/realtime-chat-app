# Realtime Chat App

A room-based real-time chat application built with Express, Socket.IO, and session-based authentication.

## Features

- Real-time messaging over WebSockets via Socket.IO
- Room-based chat — join a named room and only see messages from that room
- Lightweight session-based login (no password, username-only) using `express-session`
- Protected REST route (`/protected`) guarded by custom auth middleware
- System messages on join/leave, and automatic cleanup when a user switches rooms

## Tech Stack

- **Backend:** Node.js, Express 5
- **Real-time layer:** Socket.IO
- **Auth/session:** express-session
- **Frontend:** Plain HTML/JavaScript (Socket.IO client)

## Setup

1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd realtime-chat-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy the example env file and fill in your own values:
   ```bash
   cp .env.example .env
   ```
   | Variable | Description | Default |
   |---|---|---|
   | `PORT` | Port the server listens on | `3000` |
   | `SESSION_SECRET` | Secret used to sign session cookies — set this to a long random string | dev fallback (not for production) |

## Running the app

```bash
npm start
```

Then open **http://localhost:3000** in your browser.

To try the room feature, open the app in two browser tabs, enter the same room name in both, and start chatting.

## How it works

- On "Join Room", the client logs in via `POST /auth/login` (creating a session) and then emits a `join_room` event over the socket.
- The server tracks each socket's current room and re-broadcasts `send_message` events to everyone in that room via `io.to(room)`.
- If a socket switches rooms, it leaves its previous room first so it doesn't keep receiving messages from rooms it's no longer in.
- `GET /protected` demonstrates route-level protection: it checks `req.session.user` via `authMiddleware` and returns 401 if there's no active session.

## Project structure

```
├── server.js                # App entry point — wires up Express, sessions, and Socket.IO
├── routes/auth.js           # Login / session-check REST endpoints
├── middleware/authMiddleware.js  # Guards routes behind an active session
├── sockets/chat.js          # Socket.IO connection/room/message handling
└── public/index.html        # Minimal chat client
```

## Demo

_Screenshot/GIF placeholder — add a screenshot of the chat UI here._
