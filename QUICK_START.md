# 🚀 Quick Start Guide

## Step 1: Prerequisites Check

Before running the project, ensure you have:

- ✅ Node.js v14+ installed
- ✅ MongoDB running (local or Atlas)
- ✅ Two terminal windows ready

## Step 2: Start MongoDB

### Option A: Local MongoDB

```powershell
# Windows PowerShell
net start MongoDB

# Verify connection
mongosh
# You should see: mongosh 1.x.x
# Type 'exit' to close
```

### Option B: MongoDB Atlas

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `backend\.env` with your connection string

## Step 3: Setup Backend

```powershell
# Terminal 1
cd backend

npm install

npm start
```

Expected output:

```
✓ MongoDB connected successfully
✓ Server running on http://localhost:5000
```

### Verify Backend

Open browser and go to: `http://localhost:5000`
You should see: `{"message":"Task Management API"}`

## Step 4: Setup Frontend

```powershell
# Terminal 2 (New terminal)
cd frontend

npm install

npm run dev
```

Expected output:

```
> next dev
ready - started server on 0.0.0.0:3000
```

## Step 5: Access the App

Open your browser and go to: **http://localhost:3000**

You should see the Task Management App with:

- A form to add tasks (left side)
- Empty task list (right side)

## Testing the App

### 1. Add a Task

- Enter title: "Learn Next.js"
- Enter description: "Complete Next.js fundamentals"
- Click "Add Task"
- Task should appear in the list

### 2. Mark Task as Complete

- Click "Mark Complete" button
- Status should change to green "Completed"
- Click "Mark Pending" to revert

### 3. Delete a Task

- Click "Delete" button
- Confirm deletion
- Task should disappear from list

## Troubleshooting

### Problem: Cannot connect to MongoDB

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution**:

- Start MongoDB service
- Check if connection string is correct in `.env`

### Problem: Port already in use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution**:

- Change PORT in `backend\.env` to different port (e.g., 5001)
- Update `frontend\.env.local` accordingly

### Problem: Tasks not loading

**Solution**:

- Check browser console (F12) for errors
- Check backend terminal for error messages
- Ensure backend is running on correct port

### Problem: Cannot connect to backend from frontend

**Solution**:

- Verify `frontend\.env.local` has: `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
- Check if backend CORS is enabled (already is in this project)
- Restart frontend: `npm run dev`

## File Structure Summary

```
task-management/
├── backend/
│   ├── models/Task.js (Database schema)
│   ├── routes/tasks.js (API endpoints)
│   ├── server.js (Express server)
│   ├── package.json
│   └── .env (Configuration)
│
├── frontend/
│   ├── pages/index.js (Main page)
│   ├── components/TaskForm.js (Add task form)
│   ├── components/TaskList.js (Display tasks)
│   ├── styles/globals.css (Styling)
│   ├── package.json
│   └── .env.local (API configuration)
│
└── README.md (Full documentation)
```

## API Endpoints Reference

| Method | Endpoint                            | Purpose       |
| ------ | ----------------------------------- | ------------- |
| GET    | http://localhost:5000/api/tasks     | Get all tasks |
| POST   | http://localhost:5000/api/tasks     | Create task   |
| PUT    | http://localhost:5000/api/tasks/:id | Update task   |
| DELETE | http://localhost:5000/api/tasks/:id | Delete task   |

## Development Workflow

### Terminal 1 (Backend)

```powershell
cd backend
npm install
npm start
```

### Terminal 2 (Frontend)

```powershell
cd frontend
npm install
npm run dev
```

### Adding New Features

1. **Backend Changes**:
   - Edit files in `backend/`
   - Server auto-restarts with nodemon
   - Test API at `http://localhost:5000/api/tasks`

2. **Frontend Changes**:
   - Edit files in `frontend/`
   - Changes auto-reload in browser
   - Check browser console for errors

## Useful Commands

```bash
# Backend
npm start           # Start server
npm run dev         # Start with auto-reload
npm install         # Install dependencies

# Frontend
npm run dev         # Start dev server
npm run build       # Build for production
npm start           # Start production server

# MongoDB (from terminal)
mongosh             # Connect to MongoDB
```

## Next Steps

After the app is running:

1. **Explore the Code**:
   - Read backend/routes/tasks.js for API logic
   - Check frontend/components/TaskForm.js for form handling
   - Review styles/globals.css for styling

2. **Make Modifications**:
   - Add new fields to tasks
   - Change styling/colors
   - Add more API endpoints

3. **Learn More**:
   - [Next.js Documentation](https://nextjs.org/docs)
   - [Express.js Guide](https://expressjs.com/)
   - [MongoDB Tutorial](https://docs.mongodb.com/manual/)

## Success Checklist

✅ Backend running on http://localhost:5000  
✅ Frontend running on http://localhost:3000  
✅ Can add tasks  
✅ Can mark tasks complete  
✅ Can delete tasks  
✅ No console errors

If all checkmarks are complete, your application is ready! 🎉

---

For detailed documentation, see:

- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)
- [Main README](README.md)
