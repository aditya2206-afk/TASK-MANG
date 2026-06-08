# Task Management Application

A simple full-stack task management application built with Next.js, Express.js, and MongoDB.

## Project Structure

```
task-management/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── package.json
│   ├── .env
│   ├── .gitignore
│   └── server.js
└── frontend/
    ├── components/
    │   ├── TaskForm.js
    │   └── TaskList.js
    ├── pages/
    │   ├── _app.js
    │   ├── _document.js
    │   └── index.js
    ├── styles/
    │   └── globals.css
    ├── package.json
    ├── .env.local
    ├── .gitignore
    ├── next.config.js
```

## Tech Stack

- **Frontend**: Next.js 13, React 18, Axios, CSS3
- **Backend**: Express.js, Node.js
- **Database**: MongoDB with Mongoose
- **Styling**: Custom CSS with responsive design

## Prerequisites

Before you begin, make sure you have the following installed:

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** (Local or MongoDB Atlas)
   - **Local MongoDB**: [Download Community Edition](https://www.mongodb.com/try/download/community)
   - **MongoDB Atlas**: [Free Cloud Database](https://www.mongodb.com/cloud/atlas)

## Installation & Setup

### 1. Set Up MongoDB

#### Option A: Local MongoDB

```bash
# Install MongoDB Community Edition
# Follow instructions at: https://docs.mongodb.com/manual/installation/

# Start MongoDB service (Windows)
net start MongoDB

# Or on macOS
brew services start mongodb-community

# Or on Linux
sudo service mongod start
```

#### Option B: MongoDB Atlas (Cloud)

1. Create an account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `backend/.env`

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The backend will use the .env file with:
# MONGODB_URI=mongodb://localhost:27017/task-management
# PORT=5000

# Start the server
npm start

# Or with auto-reload (requires nodemon)
npm run dev
```

**Backend runs on**: `http://localhost:5000`

### 3. Frontend Setup

```bash
# In a new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

**Frontend runs on**: `http://localhost:3000`

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint     | Description       |
| ------ | ------------ | ----------------- |
| GET    | `/tasks`     | Get all tasks     |
| GET    | `/tasks/:id` | Get a single task |
| POST   | `/tasks`     | Create a new task |
| PUT    | `/tasks/:id` | Update a task     |
| DELETE | `/tasks/:id` | Delete a task     |

### Example Requests

**Get All Tasks**

```bash
curl http://localhost:5000/api/tasks
```

**Create a Task**

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Next.js","description":"Complete Next.js tutorial","status":"Pending"}'
```

**Update Task Status**

```bash
curl -X PUT http://localhost:5000/api/tasks/{taskId} \
  -H "Content-Type: application/json" \
  -d '{"status":"Completed"}'
```

**Delete a Task**

```bash
curl -X DELETE http://localhost:5000/api/tasks/{taskId}
```

## Features

✅ **View All Tasks** - Display all tasks in a beautiful card layout  
✅ **Add New Task** - Create tasks with title and description  
✅ **Update Status** - Mark tasks as Pending or Completed  
✅ **Delete Task** - Remove tasks from the list  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Error Handling** - User-friendly error messages  
✅ **Real-time Updates** - Immediate UI updates after actions

## Usage

1. **Open the App**: Go to `http://localhost:3000`

2. **Add a Task**:
   - Fill in the task title (required)
   - Add a description (optional)
   - Click "Add Task"

3. **View Tasks**:
   - All tasks appear in the right panel
   - Completed tasks show a green indicator
   - Pending tasks show a yellow indicator

4. **Update Task Status**:
   - Click "Mark Complete" or "Mark Pending" button

5. **Delete a Task**:
   - Click the "Delete" button and confirm

## Project Features & Code Structure

### Backend (Express.js)

**Models** (`models/Task.js`):

- Task schema with title, description, status, and timestamps
- Validation for required fields

**Routes** (`routes/tasks.js`):

- RESTful API endpoints for CRUD operations
- Error handling and validation
- Response standardization

**Server** (`server.js`):

- Express app configuration
- MongoDB connection
- CORS enabled for frontend communication
- Error handling middleware

### Frontend (Next.js)

**Pages** (`pages/index.js`):

- Main dashboard displaying all tasks
- Form to add new tasks
- Task list with actions

**Components**:

- `TaskForm.js` - Form component for adding tasks
- `TaskList.js` - Component for displaying tasks

**Styling** (`styles/globals.css`):

- Modern gradient background
- Responsive grid layout
- Card-based UI design
- Hover effects and transitions

## Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution**: Make sure MongoDB is running

```bash
# Check MongoDB status
mongosh  # Should connect successfully
```

### CORS Error in Frontend

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution**: Backend already has CORS enabled. Make sure the API URL in frontend is correct:

- Check `.env.local` has: `NEXT_PUBLIC_API_URL=http://localhost:5000/api`

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution**: Change the port in `backend/.env` or kill the process using the port

### Cannot find modules after npm install

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Running in Production

### Backend

```bash
# Build and start
npm start
```

### Frontend

```bash
# Build
npm run build

# Start production server
npm start
```

## Security Notes

- This is a beginner-friendly project without authentication
- For production, add:
  - User authentication (JWT)
  - Input validation & sanitization
  - Rate limiting
  - HTTPS/SSL
  - Environment variable validation
  - Database backups

## Future Enhancements

- User authentication and authorization
- Task categories/tags
- Task due dates and reminders
- Task filtering and sorting
- Task search functionality
- User profiles
- Dark mode
- Export tasks to PDF/CSV

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the official documentation:

- [Next.js Docs](https://nextjs.org/docs)
- [Express Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)

---

Happy coding! 🚀
