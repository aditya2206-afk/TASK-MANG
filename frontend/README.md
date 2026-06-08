# Frontend Setup Guide

## Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Configure Environment**
   - `.env.local` is pre-configured to connect to backend:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:5000/api
     ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

App will run on `http://localhost:3000`

## Dependencies

- **next** - React framework
- **react** - UI library
- **axios** - HTTP client
- **react-dom** - React rendering

## Project Structure

```
frontend/
├── pages/
│   ├── _app.js - App wrapper
│   ├── _document.js - HTML template
│   └── index.js - Home page
├── components/
│   ├── TaskForm.js - Add task form
│   └── TaskList.js - Display tasks
├── styles/
│   └── globals.css - Global styles
├── public/ - Static assets
├── .env.local - Environment config
├── next.config.js - Next.js config
└── package.json - Dependencies
```

## Features

### TaskForm Component

- Form to add new tasks
- Validates title (required)
- Shows error messages
- Loading state during submission

### TaskList Component

- Displays all tasks
- Shows task status
- Toggle status (Pending/Completed)
- Delete functionality
- Shows creation date

### Styling

- Responsive grid layout
- Mobile-friendly design
- Gradient background
- Card-based UI
- Color-coded status badges

## Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Connecting to Backend

The frontend automatically connects to the backend using:

```javascript
const API_URL = process.env.NEXT_PUBLIC_API_URL;
```

Make sure:

1. Backend is running on `http://localhost:5000`
2. `.env.local` has correct API URL
3. Backend has CORS enabled (already configured)

## Common Issues

### Cannot connect to backend

- Check if backend server is running
- Verify API URL in `.env.local`
- Check browser console for error messages

### Styles not showing

- Hard refresh page (Ctrl+Shift+R)
- Clear Next.js cache: `rm -rf .next`

### Port 3000 already in use

```bash
# Use different port
npm run dev -- -p 3001
```

## Building for Production

```bash
# Build the app
npm run build

# Start production server
npm start
```

This will create an optimized production build.

## Debugging

### View API Requests

- Open browser DevTools (F12)
- Go to Network tab
- Perform actions and inspect requests

### Console Logs

- Check browser console for any errors
- Component logs will appear in terminal

### Environment Variables

- Verify `.env.local` exists
- Variables must start with `NEXT_PUBLIC_` to be accessible in browser
