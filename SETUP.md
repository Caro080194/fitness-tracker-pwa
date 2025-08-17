# Fitness Tracker PWA - Setup Guide

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MongoDB** - You'll need MongoDB running locally or a cloud instance

## MongoDB Setup Options

### Option 1: Local MongoDB (Recommended for development)
```bash
# Install MongoDB using Homebrew (macOS)
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb/brew/mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `server/.env` with your Atlas connection string

## Installation & Setup

1. **Clone and install dependencies:**
   ```bash
   cd /Users/carolineleny/CascadeProjects/fitness-tracker-pwa
   npm run install-all
   ```

2. **Set up environment variables:**
   ```bash
   # The .env file is already created in server/.env
   # Update MONGODB_URI if using Atlas or different local setup
   ```

3. **Seed the database (after MongoDB is running):**
   ```bash
   cd server
   npm run seed
   ```

4. **Start development servers:**
   ```bash
   # From project root
   npm run dev
   ```

This will start:
- React frontend on http://localhost:3000
- Express backend on http://localhost:5000

## Project Structure

```
fitness-tracker-pwa/
├── client/                 # React frontend
│   ├── public/
│   │   ├── manifest.json  # PWA manifest
│   │   └── sw.js         # Service worker
│   └── src/
│       ├── components/    # Reusable components
│       ├── pages/        # Route components
│       └── App.js        # Main app component
├── server/                # Express backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── seedData.js       # Sample data
│   └── server.js         # Express server
└── package.json          # Root package.json with dev scripts
```

## Features Implemented

✅ **Backend (Express + MongoDB)**
- REST API for workouts, notes, measurements
- MongoDB models with Mongoose
- CORS enabled for frontend communication

✅ **Frontend (React)**
- Routing with React Router
- Home dashboard with stats
- Workouts page with exercise tracking
- Profile page for measurements
- Responsive design

✅ **PWA Features**
- Service worker for offline caching
- Web app manifest for installation
- Mobile-friendly responsive design

## API Endpoints

- `GET/POST /api/workouts` - Manage workouts
- `GET/POST /api/notes` - Exercise notes
- `GET/POST /api/measurements` - Profile measurements
- `GET /api/health` - Health check

## Next Steps

1. Start MongoDB service
2. Run `npm run seed` to add sample data
3. Access the app at http://localhost:3000
4. Install as PWA from browser menu

## Troubleshooting

**MongoDB Connection Issues:**
- Ensure MongoDB is running: `brew services list | grep mongodb`
- Check connection string in `server/.env`
- For Atlas: Whitelist your IP address

**Port Conflicts:**
- Frontend (3000) and backend (5000) ports can be changed in respective package.json files
