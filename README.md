# MERN Task Manager

A simple full-stack MERN project for managing tasks. It includes create, view, update, and delete operations.

## Tech stack
- MongoDB + Mongoose
- Express.js + Node.js
- React + Vite
- Plain CSS

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## 1. Configure the backend

```bash
cd backend
cp .env.example .env
```

Open `backend/.env` and set your MongoDB connection string.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mern_task_manager
```

Install and start the backend:

```bash
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | API health check |

## Project structure

```text
mern-task-manager/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── index.html
```

## Notes
- `backend/.env` is ignored by Git. Never commit database credentials.
- The frontend uses the Vite development proxy to communicate with the backend.
