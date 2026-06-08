# ✅ Verification Checklist & Testing Guide

## Pre-Installation Verification

Before you start, verify your setup:

```powershell
# Check Node.js version (should be v14+)
node --version

# Check npm version
npm --version

# Verify MongoDB is accessible
mongosh --version
```

## Installation Verification

After following the Quick Start guide, verify:

### ✅ Backend Installation

```powershell
cd backend

# Verify packages installed
Test-Path "node_modules" -PathType Container
# Should return True

# Try starting server
npm start
# Should show:
# ✓ MongoDB connected successfully
# ✓ Server running on http://localhost:5000
```

### ✅ Frontend Installation

```powershell
cd frontend

# Verify packages installed
Test-Path "node_modules" -PathType Container
# Should return True

# Try starting dev server
npm run dev
# Should show:
# ready - started server on 0.0.0.0:3000
```

## Runtime Verification

### ✅ Backend API Test

While backend is running:

```powershell
# Test 1: Check backend is responding
curl http://localhost:5000
# Expected: {"message":"Task Management API"}

# Test 2: Get all tasks (initially empty)
curl http://localhost:5000/api/tasks
# Expected: {"success":true,"count":0,"data":[]}

# Test 3: Create a task
curl -X POST http://localhost:5000/api/tasks `
  -H "Content-Type: application/json" `
  -d '{"title":"Test Task","description":"Testing API","status":"Pending"}'
# Expected: Returns created task with _id

# Test 4: Get all tasks (should now show 1)
curl http://localhost:5000/api/tasks
# Expected: {"success":true,"count":1,"data":[...]}
```

### ✅ Frontend Verification

1. **Open http://localhost:3000 in browser**
   - [ ] Page loads without errors
   - [ ] Purple gradient background visible
   - [ ] Header shows "📝 Task Management App"

2. **Check Console (F12 → Console tab)**
   - [ ] No red error messages
   - [ ] No CORS warnings
   - [ ] API calls show in Network tab

3. **Test Adding Task**
   - [ ] Enter "Test Task" in title field
   - [ ] Enter "Testing the app" in description
   - [ ] Click "Add Task" button
   - [ ] Task appears in right panel
   - [ ] Form clears after submission

4. **Test Task Appears in List**
   - [ ] Task card visible
   - [ ] Title matches what you entered
   - [ ] Status shows "Pending" in yellow badge
   - [ ] Date is shown

5. **Test Mark Complete**
   - [ ] Click "Mark Complete" button
   - [ ] Task card background changes to light green
   - [ ] Status badge changes to "Completed" in green
   - [ ] Button changes to "Mark Pending"

6. **Test Mark Back to Pending**
   - [ ] Click "Mark Pending" button
   - [ ] Task reverts to Pending state
   - [ ] Colors change back to original

7. **Test Delete**
   - [ ] Click "Delete" button
   - [ ] Confirmation dialog appears
   - [ ] Click "OK" to confirm
   - [ ] Task disappears from list

### ✅ Database Verification

While backend is running:

```powershell
# Connect to MongoDB
mongosh

# You should see:
# Current Mongosh Log ID: ...
# Connecting to: mongodb://localhost:27017/?...

# Switch to task-management database
use task-management
# Should respond: switched to db task-management

# View all tasks
db.tasks.find().pretty()
# Should show tasks you created in the app

# View task count
db.tasks.countDocuments()
# Should match the number of tasks in the app

# Exit
exit
```

## Complete Testing Workflow

### Test 1: Create Multiple Tasks

1. **Backend Running**: `npm start` in backend folder
2. **Frontend Running**: `npm run dev` in frontend folder
3. **Add 3 Tasks**:
   - Task 1: "Learn React" → "Study React fundamentals"
   - Task 2: "Learn MongoDB" → "Complete MongoDB basics"
   - Task 3: "Build Project" → "Create full-stack app"

4. **Verify**:
   - [ ] All 3 tasks appear in list
   - [ ] Created dates are correct
   - [ ] All status show "Pending"
   - [ ] No errors in console

### Test 2: Status Management

1. **Mark Task 1 as Complete**
   - [ ] Click "Mark Complete"
   - [ ] Status changes to green "Completed"

2. **Mark Task 2 as Complete**
   - [ ] Click "Mark Complete"
   - [ ] Status changes to green "Completed"

3. **Mark Task 1 back to Pending**
   - [ ] Click "Mark Pending"
   - [ ] Status reverts to yellow "Pending"

4. **Verify in MongoDB**:
   ```powershell
   mongosh
   use task-management
   db.tasks.countDocuments({status: "Completed"})
   # Should return 1
   db.tasks.countDocuments({status: "Pending"})
   # Should return 2
   ```

### Test 3: Delete Operations

1. **Delete Task 3**
   - [ ] Click "Delete" button
   - [ ] Confirm deletion
   - [ ] Task disappears
   - [ ] Only 2 tasks remain

2. **Delete Task 1**
   - [ ] Click "Delete" button
   - [ ] Confirm deletion
   - [ ] Only 1 task remains

3. **Verify in MongoDB**:
   ```powershell
   mongosh
   use task-management
   db.tasks.countDocuments()
   # Should return 1
   db.tasks.find().pretty()
   # Should show only "Learn MongoDB" task
   ```

### Test 4: Form Validation

1. **Try to submit empty title**
   - [ ] Enter no title
   - [ ] Enter description: "Test"
   - [ ] Click "Add Task"
   - [ ] Error message appears: "Title is required"
   - [ ] Task is NOT created

2. **Submit with valid title**
   - [ ] Enter title: "Valid Task"
   - [ ] Leave description empty
   - [ ] Click "Add Task"
   - [ ] Task is created successfully
   - [ ] Description field is empty for this task

### Test 5: Error Handling

1. **Stop Backend**
   - Press Ctrl+C in backend terminal

2. **Try to Add Task in Frontend**
   - [ ] Error banner appears
   - [ ] Message shows: "Failed to fetch tasks. Make sure the backend is running."
   - [ ] "Retry" button is available

3. **Start Backend Again**
   - Run `npm start` in backend folder

4. **Click Retry**
   - [ ] Tasks load successfully
   - [ ] Error banner disappears
   - [ ] All previous tasks reappear

## Performance Verification

### Check Page Load Time

1. Open DevTools (F12)
2. Go to "Network" tab
3. Refresh page (F5)
4. [ ] Initial page load < 2 seconds
5. [ ] No failed network requests

### Check Browser Memory

1. Open DevTools (F12)
2. Go to "Memory" tab
3. Take heap snapshot
4. [ ] Memory usage < 50MB
5. [ ] No memory leaks

## Mobile Responsive Testing

### Test on Mobile View

1. Open DevTools (F12)
2. Click device toggle (Ctrl+Shift+M)
3. Select "iPhone 12"

Verify:

- [ ] Header text is readable
- [ ] Form is full width
- [ ] Task cards are stacked vertically
- [ ] Buttons are clickable
- [ ] No horizontal scroll

### Test on Tablet View

1. Select "iPad Pro" in device toggle

Verify:

- [ ] Layout adjusts appropriately
- [ ] Form and list side-by-side or stacked based on width
- [ ] All elements are responsive

## Security Verification

### Test Input Validation

1. **Try SQL Injection** (should NOT affect anything):
   - Title: `'; DROP TABLE tasks; --`
   - [ ] Task creates normally
   - [ ] Task title shows the literal string
   - [ ] Database is not affected

2. **Try HTML/JavaScript Injection**:
   - Title: `<script>alert('XSS')</script>`
   - [ ] No alert appears
   - [ ] Task is created with literal HTML as title

## Cleanup

To completely remove the project:

```powershell
# Delete local database
mongosh
use task-management
db.dropDatabase()
exit

# Delete project folder
Remove-Item -Recurse "task-management"
```

## Summary

✅ All tests passed = Your application is fully functional!

| Component          | Status | Details                                  |
| ------------------ | ------ | ---------------------------------------- |
| Backend Server     | ✅     | Running on http://localhost:5000         |
| Frontend App       | ✅     | Running on http://localhost:3000         |
| MongoDB Connection | ✅     | Connected and storing data               |
| CRUD Operations    | ✅     | Create, Read, Update, Delete all working |
| Form Validation    | ✅     | Validates required fields                |
| Error Handling     | ✅     | Shows user-friendly error messages       |
| Responsive Design  | ✅     | Works on desktop, tablet, mobile         |
| Data Persistence   | ✅     | Data stored and retrieved from MongoDB   |

If any test fails, refer to the Troubleshooting section in the README.md or QUICK_START.md

---

**Congratulations!** Your full-stack Task Management Application is ready for development and deployment! 🎉
