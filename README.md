# Task Tracker (MERN Stack)

A full-stack, responsive, and modern task management web application built with the MERN tech stack. It features complete JWT-based user authentication, task filtering, real-time statistics, and a sleek glassmorphic UI styled with Tailwind CSS.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React (Vite), Axios, React Router v6, Tailwind CSS, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Authentication** | JSON Web Tokens (JWT) + bcryptjs |

---

## Folder Structure

```text
task-tracker/
├── client/                # React Frontend
│   ├── src/
│   │   ├── api/           # Axios global client with JWT interceptor
│   │   ├── components/    # Reusable UI parts (TaskForm, TaskList, TaskItem, FilterBar)
│   │   ├── context/       # Auth state provider
│   │   ├── pages/         # Page Views (Login, Register, Dashboard)
│   │   ├── App.jsx        # Routing configuration and Private Routes
│   │   └── main.jsx       # Client entrypoint
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
├── server/                # Node/Express Backend
│   ├── controllers/       # Auth and Task controller implementations
│   ├── middleware/        # JWT authMiddleware
│   ├── models/            # User & Task schemas
│   ├── routes/            # Route endpoints
│   ├── server.js          # Main Express setup and DB connection
│   ├── .env               # Server configuration variables
│   └── package.json
└── README.md              # Documentation
```

---

## Setup & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+ recommended) and [MongoDB](https://www.mongodb.com/) installed and running locally, or configure a MongoDB Atlas cluster URI.

### 1. Backend Setup
1. Open a terminal and navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Double check or update variables in the `.env` file:
   - `PORT`: Server port (default: `5000`)
   - `MONGO_URI`: MongoDB connection string (default: `mongodb://127.0.0.1:27017/task-tracker`)
   - `JWT_SECRET`: Any long secret string for encoding tokens
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The server starts on `http://localhost:5000`.*

### 2. Frontend Setup
1. Open another terminal and navigate to the `client/` directory:
   ```bash
   cd client
   ```
2. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *The client starts on `http://localhost:5173`.*

---

## Key Features

1. **User Auth Workspace**: Secure registers and logins with client local storage token caching.
2. **Private Dashboard**: Tasks are fully isolated. Logged-in users can only view, create, edit, or delete their own tasks.
3. **Task CRUD**: Add new tasks with descriptions, edit titles/details, mark status complete/pending, or delete tasks.
4. **Completion Statistics**: Dynamic count metrics showcasing total, pending, and completed tasks along with a visual progress bar.
5. **Filters**: Filter tasks dynamically between *All*, *Pending*, and *Completed*.
6. **Mobile-Responsive UI**: Clean premium layout built with glassmorphic cards, custom scrolling, and fluid animations.
