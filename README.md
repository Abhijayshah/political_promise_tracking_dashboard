# Political Promise Tracker

A MERN stack application to track political promises.

## Project Structure

- **client/**: Frontend application (React + Vite)
- **server/**: Backend API (Node.js + Express + MongoDB)

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)

### Local Development

1.  **Server Setup**
    ```bash
    cd server
    npm install
    # Copy .env.example to .env and configure your variables
    cp .env.example .env
    npm run dev
    ```
    Server runs on `http://localhost:5001`.

2.  **Client Setup**
    ```bash
    cd client
    npm install
    npm run dev
    ```
    Client runs on `http://localhost:5173`.

## Deployment

### Client
The `client` directory is a standard Vite app.
- Build command: `npm run build`
- Output directory: `dist`

### Server
The `server` directory is a standard Node.js Express app.
- Start command: `npm start`