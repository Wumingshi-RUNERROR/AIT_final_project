# BoardGame Online

A web platform for playing board games online with friends in real time. Players can create or join game rooms, chat, and compete against each other — all in the browser, no download required.

Currently supports **Machi Koro**, with plans to expand the game library.

---

## Features

- **User Accounts** — Register and log in with secure password hashing (bcrypt)
- **Game Lobby** — Browse open rooms, create a password-protected room, or join an existing one
- **Real-Time Gameplay** — All game actions (dice rolls, purchases, turn changes) sync instantly across all players via Socket.io
- **Responsive UI** — Built with Tailwind CSS for a clean, modern experience on any screen size

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Real-Time | Socket.io |
| Database | MongoDB + Mongoose |
| Auth | bcrypt, express-session |
| Frontend | HTML, Tailwind CSS, Vanilla JS |

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/Wumingshi-RUNERROR/AIT_final_project.git
cd AIT_final_project

# Install dependencies
npm install

# Create a .env file with your config
cp .env.example .env
# Edit .env and fill in MONGODB_URI and SESSION_SECRET

# Start the server
node src/app.mjs
```

Then open `http://localhost:3000` in your browser.

---

## Project Structure

```
AIT_final_project/
├── src/
│   ├── app.mjs              # Express server & Socket.io logic
│   ├── db.mjs               # Mongoose models (User, Room, Game)
│   └── gameLogic/
│       └── machiKoro.mjs    # Game rules and state management
├── static/
│   ├── templates/           # HTML pages
│   └── images/              # Game assets
└── package.json
```

---

## Roadmap

- [ ] Add more board games
- [ ] In-room chat
- [ ] Player profiles and game history
- [ ] Spectator mode
- [ ] Mobile-friendly game UI

---

## License

MIT
