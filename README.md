# Live Cursor App

A real-time collaborative cursor sharing application. This project consists of a React frontend (client) and a Node.js backend (server) that allows multiple users to see each other's mouse cursors live on a shared web page.

## Features

- Real-time cursor sharing between users
- Simple authentication/login (if implemented)
- Modern React frontend (Vite, functional components, hooks)
- Node.js/Express backend with WebSocket support

## Project Structure

```
client/      # React frontend (Vite)
server/      # Node.js backend (WebSocket server)
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn

### Setup

#### 1. Clone the repository

```bash
git clone <repo-url>
cd live-cursor-app
```

#### 2. Install dependencies

##### Client

```bash
cd client
npm install
```

##### Server

```bash
cd ../server
npm install
```

#### 3. Start the development servers

##### Start the backend server

```bash
cd server
npm start
```

##### Start the frontend (in a new terminal)

```bash
cd client
npm run dev
```

#### 4. Open the app

Visit [http://localhost:5173](http://localhost:5173) in your browser.

## Folder Details

- `client/src/components/` - React components (Cursor, Home, Login, etc.)
- `client/src/hooks/` - Custom React hooks
- `server/index.js` - Main backend server file

## Customization

- Update UI in `client/src/components/`
- Modify backend logic in `server/index.js`

## License

MIT

---

Feel free to contribute or open issues for improvements!
