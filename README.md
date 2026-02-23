# 🎬 NETFLUX — Netflix Web App Prototype

## Tech Stack

**Frontend:** React 18 (via CDN, no build step) + vanilla CSS  
**Backend:** Node.js + Express  
**State Management:** React Context API  
**Styling:** Custom CSS with CSS variables (no Tailwind needed for HTML prototype)

---

## Project Structure

```
netflix-app/
├── frontend/
│   └── index.html          ← Self-contained React app (open directly in browser)
│
└── backend/
    ├── server.js           ← Express API server
    └── package.json
```

---

## Running the App

### Option A — Frontend Only (no setup needed)
Just open `frontend/index.html` directly in your browser. Works standalone with embedded movie data.

### Option B — Full Stack

**1. Start the backend:**
```bash
cd backend
npm install
npm start
# API running at http://localhost:3001
```

**2. Open the frontend:**
```bash
# Simply open frontend/index.html in your browser
# Or serve it:
npx serve frontend
```

The frontend auto-detects the backend — if it's running, it fetches from the API; otherwise it falls back to embedded data gracefully.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/movies` | Returns all 9 movies with metadata + stream URLs |
| `POST` | `/play/:movieId` | Logs playback start, returns session + streamUrl |
| `POST` | `/stop/:movieId` | Resets movie status to "available" |
| `GET` | `/playback-log` | Returns full playback history |

**Example Response — GET /movies:**
```json
{
  "success": true,
  "count": 9,
  "data": [
    {
      "id": 1,
      "name": "Cosmic Odyssey",
      "logo": "🚀",
      "genre": "Sci-Fi",
      "year": 2024,
      "rating": "8.4",
      "status": "available",
      "streamUrl": "https://commondatastorage.googleapis.com/...",
      "duration": "2h 18m"
    }
  ]
}
```

---

## Features

- ✅ **Hover preview** — background video plays on hover (300ms debounce)
- ✅ **Click to play** — fullscreen player with video controls
- ✅ **Back button** — top-left, visible on mouse move, returns to browse
- ✅ **Only one preview at a time** — previous preview stops when hovering new card
- ✅ **Context API** state management
- ✅ **POST /play/:movieId** called on every movie click
- ✅ **Responsive** — 3 cols → 2 cols → 1 col
- ✅ **Graceful fallback** — works without backend

---

## Video Sources

Sample `.mp4` files from Google's public test bucket:
`https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/`

These are royalty-free test videos designed for player/streaming demos.  
In production, replace `streamUrl` values with real `.mp4`, `.m3u8`, or DASH stream URLs.

---

## Bonus Points Implemented

- 🎨 Custom cinematic dark aesthetic with animated card hover effects
- 📱 Fully responsive grid layout
- 🔴 Live stream indicator in nav
- ✨ Staggered card animations on load
- 🎭 Background video preview with smooth opacity transitions
- 🛡️ Backend error handling + status validation
- 📋 Playback session logging
