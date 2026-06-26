# TaskFlow — MERN Stack Task Manager
### Complete Setup & Explanation Guide

---

## 📦 What is MERN?

| Letter | Technology | Role |
|--------|-----------|------|
| **M** | MongoDB    | Database — stores all data |
| **E** | Express.js | Backend framework — handles API routes |
| **R** | React.js   | Frontend — what the user sees |
| **N** | Node.js    | Runtime — runs JavaScript on the server |

---

## 🛠️ Software to Install First

### 1. Node.js (Required)
- Download from: https://nodejs.org
- Choose the **LTS version** (Long Term Support)
- After install, verify in terminal:
  ```
  node --version
  npm --version
  ```

### 2. MongoDB Community Edition (Required for Database)
- Download from: https://www.mongodb.com/try/download/community
- Install with default settings
- Also install **MongoDB Compass** (GUI to see your database visually)
- After install, start MongoDB service:
  - **Windows**: It starts automatically as a service
  - **Mac**: `brew services start mongodb-community`
  - **Linux**: `sudo systemctl start mongod`

### 3. VS Code Extensions (Recommended)
Open VS Code → Extensions (Ctrl+Shift+X) and install:
- **ES7+ React/Redux/React-Native snippets** — React shortcuts
- **Prettier** — Code formatter
- **MongoDB for VS Code** — View database inside VS Code
- **Thunder Client** — Test API without Postman

---

## 📁 Project Structure Explained

```
task-manager/
│
├── backend/                  ← Node.js + Express server
│   ├── config/
│   │   └── db.js             ← MongoDB connection setup
│   ├── models/
│   │   ├── User.js           ← User schema (name, email, password)
│   │   └── Task.js           ← Task schema (title, status, priority)
│   ├── routes/
│   │   ├── authRoutes.js     ← /api/auth/register, /api/auth/login
│   │   └── taskRoutes.js     ← /api/tasks CRUD operations
│   ├── middleware/
│   │   └── authMiddleware.js ← JWT token verification
│   ├── .env                  ← Secret config (port, DB URL, JWT key)
│   ├── server.js             ← Main entry point for backend
│   └── package.json          ← Backend dependencies list
│
└── frontend/                 ← React application
    ├── public/
    │   └── index.html        ← Single HTML file React uses
    └── src/
        ├── context/
        │   └── AuthContext.js    ← Global login state
        ├── components/
        │   ├── Navbar.js         ← Top navigation bar
        │   ├── TaskCard.js       ← Individual task card
        │   ├── TaskModal.js      ← Add/Edit task popup
        │   └── PrivateRoute.js   ← Protects dashboard from guests
        ├── pages/
        │   ├── Login.js          ← Login page
        │   ├── Register.js       ← Register page
        │   └── Dashboard.js      ← Main task management page
        ├── utils/
        │   └── api.js            ← Axios config to call backend
        ├── App.js                ← Routes setup
        ├── App.css               ← All styles
        └── index.js              ← React entry point
```

---

## ⚡ How to Run the Project (Step by Step)

### Step 1 — Install Backend Dependencies
Open terminal in VS Code. Navigate to backend folder:
```bash
cd task-manager/backend
npm install
```
This installs: Express, Mongoose, JWT, bcryptjs, dotenv, cors, nodemon

### Step 2 — Configure Environment Variables
Open `backend/.env` and make sure it looks like this:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### Step 3 — Start the Backend Server
```bash
cd task-manager/backend
npm run dev
```
You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: localhost
```

### Step 4 — Install Frontend Dependencies
Open a **new terminal** (keep backend running):
```bash
cd task-manager/frontend
npm install
```

### Step 5 — Start the React Frontend
```bash
cd task-manager/frontend
npm start
```
Browser opens automatically at: **http://localhost:3000**

---

## 🔌 How the App Works (Data Flow)

```
User clicks "Add Task" in React
        ↓
React sends POST request to http://localhost:5000/api/tasks
        ↓
Express receives request, checks JWT token in header
        ↓
Mongoose creates a new Task document in MongoDB
        ↓
MongoDB saves it and returns the saved task
        ↓
Express sends task back as JSON response
        ↓
React receives it, updates the screen
```

---

## 🔐 Authentication Flow

1. User registers → password is **hashed** with bcrypt → saved to MongoDB
2. User logs in → password compared with hash → JWT token generated
3. Token stored in **localStorage** in browser
4. Every API request sends token in **Authorization header**
5. Backend **middleware** verifies token before allowing access

---

## 🌐 API Endpoints

| Method | Route | Description | Auth Required |
|--------|-------|-------------|---------------|
| POST | /api/auth/register | Create new account | No |
| POST | /api/auth/login | Login and get token | No |
| GET | /api/auth/me | Get current user | Yes |
| GET | /api/tasks | Get all my tasks | Yes |
| POST | /api/tasks | Create a task | Yes |
| PUT | /api/tasks/:id | Update a task | Yes |
| DELETE | /api/tasks/:id | Delete a task | Yes |

---

## 📊 Database Collections (MongoDB)

### Users Collection
```json
{
  "_id": "ObjectId(...)",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2b$10$hashedpassword...",
  "createdAt": "2024-01-15T10:00:00.000Z"
}
```

### Tasks Collection
```json
{
  "_id": "ObjectId(...)",
  "user": "ObjectId(user_id_here)",
  "title": "Complete MERN project",
  "description": "Build the full stack app",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2024-02-01T00:00:00.000Z",
  "createdAt": "2024-01-15T10:00:00.000Z"
}
```

---

## ✅ Features Implemented

- [x] User registration and login
- [x] JWT authentication (secure token-based)
- [x] Password hashing (bcrypt)
- [x] Create tasks with title, description, priority, due date
- [x] Read all tasks (filtered by status/priority/search)
- [x] Update tasks (edit any field)
- [x] Delete tasks
- [x] Quick status change from task card
- [x] Stats dashboard (total, todo, in-progress, completed)
- [x] Overdue date highlighting
- [x] Protected routes (guests can't access dashboard)
- [x] Responsive design (mobile friendly)
- [x] Toast notifications for feedback

---

## 🔧 Troubleshooting

**"Cannot connect to MongoDB"**
→ Make sure MongoDB service is running
→ Check MONGO_URI in .env matches your MongoDB port (default 27017)

**"Port 5000 already in use"**
→ Change PORT=5001 in .env

**React says "proxy error"**
→ Make sure backend is running on port 5000 before starting React

**"npm install" fails**
→ Delete node_modules folder and try again
→ Make sure Node.js is installed correctly

---

## 📚 Technologies & npm Packages

### Backend
| Package | Purpose |
|---------|---------|
| express | Web framework — creates API routes |
| mongoose | ODM — connects to MongoDB, defines schemas |
| bcryptjs | Hashes passwords securely |
| jsonwebtoken | Creates and verifies JWT tokens |
| dotenv | Loads .env variables |
| cors | Allows React to call the Express API |
| nodemon | Auto-restarts server on file save |

### Frontend
| Package | Purpose |
|---------|---------|
| react | UI library |
| react-router-dom | Client-side page routing |
| axios | Makes HTTP requests to backend |
| react-hot-toast | Shows notification messages |
