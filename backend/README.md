# Backend Setup Guide

## Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Configure Environment**
   - Edit `.env` file:
     ```
     MONGODB_URI=mongodb://localhost:27017/task-management
     PORT=5000
     NODE_ENV=development
     ```

3. **Start Server**
   ```bash
   npm start
   ```

Server will run on `http://localhost:5000`

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **nodemon** - Auto-restart on file changes (dev only)

## API Documentation

### Get All Tasks

- **Endpoint**: `GET /api/tasks`
- **Response**:
  ```json
  {
    "success": true,
    "count": 2,
    "data": [
      {
        "_id": "...",
        "title": "Learn Node.js",
        "description": "Complete Node.js tutorial",
        "status": "Pending",
        "createdAt": "...",
        "updatedAt": "..."
      }
    ]
  }
  ```

### Get Single Task

- **Endpoint**: `GET /api/tasks/:id`
- **Response**: Same as single task object

### Create Task

- **Endpoint**: `POST /api/tasks`
- **Body**:
  ```json
  {
    "title": "Learn Next.js",
    "description": "Complete Next.js tutorial",
    "status": "Pending"
  }
  ```
- **Response**: Created task object

### Update Task

- **Endpoint**: `PUT /api/tasks/:id`
- **Body**: Any fields to update
  ```json
  {
    "status": "Completed"
  }
  ```
- **Response**: Updated task object

### Delete Task

- **Endpoint**: `DELETE /api/tasks/:id`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Task deleted successfully",
    "data": { ... }
  }
  ```

## Debugging

### Enable Logging

MongoDB connection messages will show:

- ✓ MongoDB connected successfully
- ✗ MongoDB connection error

### View Database

```bash
# Connect to MongoDB
mongosh

# Use task-management database
use task-management

# View tasks collection
db.tasks.find().pretty()
```

## Files Overview

- `server.js` - Main Express server
- `models/Task.js` - Mongoose schema
- `routes/tasks.js` - API endpoints
- `.env` - Configuration
- `package.json` - Dependencies
