# Fitness Tracker PWA

A Progressive Web App fitness tracker built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Workout Programs**: Strength training and running plans
- **Exercise Tracking**: Check off completed exercises and add notes
- **Profile Management**: Track measurements, max lifts, and run times
- **Offline Support**: PWA functionality with service worker caching
- **Data Persistence**: MongoDB storage

## Project Structure

```
fitness-tracker-pwa/
├── client/          # React frontend
├── server/          # Express backend
└── package.json     # Root package.json with dev scripts
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm run install-all
   ```

2. **Set up environment variables:**
   - Copy `server/.env.example` to `server/.env`
   - Add your MongoDB connection string

3. **Start development servers:**
   ```bash
   npm run dev
   ```

This will start both the React frontend (port 3000) and Express backend (port 5000).

## Environment Variables

Create a `server/.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/fitness-tracker
PORT=5000
NODE_ENV=development
```

## API Endpoints

- `GET/POST /api/workouts` - Workout programs and sessions
- `GET/POST /api/notes` - Exercise notes and comments
- `GET/POST /api/measurements` - Profile measurements and benchmarks

## PWA Features

- Service worker for offline caching
- Web app manifest for installation
- Responsive design for mobile use
