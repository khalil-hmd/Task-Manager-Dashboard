# Task Manager Dashboard

نظام لإدارة المهام مثل Trello (نسخة مبسطة)

A simplified Trello-like task management system built with React, Node.js, and MongoDB.

## 🎯 Features

- ✅ Create tasks
- ✅ Edit and delete tasks
- ✅ Change task status (To Do / In Progress / Done)
- ✅ User authentication with JWT
- ✅ Beautiful modern UI with Tailwind CSS
- ✅ MongoDB database integration

## 🛠️ Technologies

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 Installation

### Backend Setup
1. Navigate to the backend folder:
   ```
   cd backend
   ```

2. Install dependencies (ensure Node.js is installed):
   ```
   npm install
   ```

3. Create a `.env` file with:
   ```
   MONGO_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=your_jwt_secret_here
   ```

4. Start MongoDB (if running locally)

5. Run the server:
   ```
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`

## 🚀 Usage

1. **Register** - Create a new account
2. **Login** - Sign in with your credentials
3. **Create Tasks** - Add new tasks using the form
4. **Manage Tasks** - Edit task details or status
5. **Delete Tasks** - Remove tasks when complete
6. **Organize** - Tasks are organized in columns by status

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🎨 Design Features

- Gradient background (blue to purple)
- Responsive grid layout
- Smooth transitions and hover effects
- Modern card-based design
- Easy-to-use navigation

## 📂 Project Structure

```
Dashboard/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Dashboard.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

## 🔐 Security

- Passwords are hashed with bcryptjs
- JWT tokens for secure authentication
- Protected routes with authentication middleware
- User authorization for task operations

## 📝 License

MIT