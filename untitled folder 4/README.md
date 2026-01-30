# TodoFlow - To-Do Web App

A full-stack task management application built with React.js, Node.js (Express), MongoDB, and Manual Authentication (JWT).

## Features
- **Authentication**: Sign up and Log in securely using Email/Password (JWT + Bcrypt).
- **Boards**: Create, view, and delete boards.
- **Todos**: Add todos to boards, move them between statuses (To Do, In Progress, Done), and delete them.
- **Responsive Design**: Works on desktop and mobile.

## Tech Stack
- **Frontend**: React.js (Vite), Axios
- **Backend**: Node.js, Express.js, Mongoose, JWT, Bcrypt
- **Database**: MongoDB

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas URI

### 1. Server Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - The `.env` file is already created. Update `MONGODB_URI` if needed.
   - `JWT_SECRET` is set to a default value, update it for production.

4. Start the server:
   ```bash
   npm start
   # or
   node index.js
   ```
   The server runs on http://localhost:5001.

### 2. Client Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```
   The app will run on http://localhost:5173.

## Usage
1. Sign up for a new account (Email/Password).
2. Create a board (e.g., "Internship Project").
3. Click on the board to view details.
4. Add tasks and manage their status.
