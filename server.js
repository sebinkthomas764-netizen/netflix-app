const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const movies = [
  {
    id: 1,
    name: "Cosmic Odyssey",
    logo: "🚀",
    genre: "Sci-Fi",
    year: 2024,
    rating: "8.4",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "An epic journey through the cosmos where humanity faces its greatest challenge.",
    duration: "2h 18m"
  },
  {
    id: 2,
    name: "Shadow Protocol",
    logo: "🕵️",
    genre: "Thriller",
    year: 2023,
    rating: "7.9",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "A covert operative uncovers a global conspiracy that threatens world order.",
    duration: "1h 52m"
  },
  {
    id: 3,
    name: "Neon Requiem",
    logo: "🌆",
    genre: "Drama",
    year: 2024,
    rating: "9.1",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "In the rain-soaked streets of Neo Tokyo, love and loss intertwine in the digital age.",
    duration: "2h 05m"
  },
  {
    id: 4,
    name: "The Last Frontier",
    logo: "🏔️",
    genre: "Adventure",
    year: 2023,
    rating: "8.2",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "A team of explorers venture into the uncharted wilderness beyond the edge of civilization.",
    duration: "1h 47m"
  },
  {
    id: 5,
    name: "Crimson Tide Rising",
    logo: "🌊",
    genre: "Action",
    year: 2024,
    rating: "7.6",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Naval warfare reaches new depths as submarines clash beneath the Arctic ice.",
    duration: "2h 01m"
  },
  {
    id: 6,
    name: "Echoes of Tomorrow",
    logo: "⏰",
    genre: "Sci-Fi",
    year: 2023,
    rating: "8.7",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Time fractures when a physicist accidentally opens a portal to multiple futures.",
    duration: "2h 23m"
  },
  {
    id: 7,
    name: "Wildfire Season",
    logo: "🔥",
    genre: "Drama",
    year: 2024,
    rating: "8.0",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    description: "Firefighters battle impossible blazes while protecting their fractured community.",
    duration: "1h 58m"
  },
  {
    id: 8,
    name: "Glass Labyrinth",
    logo: "🔮",
    genre: "Mystery",
    year: 2023,
    rating: "8.5",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    description: "A detective navigates a surreal mansion where every room holds a deadly secret.",
    duration: "1h 44m"
  },
  {
    id: 9,
    name: "Velocity",
    logo: "⚡",
    genre: "Action",
    year: 2024,
    rating: "7.8",
    status: "available",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    description: "The world's fastest street racer must outrun a criminal syndicate across five continents.",
    duration: "1h 55m"
  }
];

const playbackLog = [];

app.get('/movies', (req, res) => {
  res.json({
    success: true,
    count: movies.length,
    data: movies
  });
});

app.post('/play/:movieId', (req, res) => {
  const movieId = parseInt(req.params.movieId);
  const movie = movies.find(m => m.id === movieId);

  if (!movie) {
    return res.status(404).json({ success: false, error: 'Movie not found' });
  }

  if (movie.status !== 'available') {
    return res.status(400).json({ success: false, error: 'Movie not available for playback' });
  }

  const entry = {
    movieId,
    movieName: movie.name,
    startedAt: new Date().toISOString(),
    sessionId: `sess_${Date.now()}`
  };

  movies.find(m => m.id === movieId).status = 'playing';
  playbackLog.push(entry);

  console.log(`[PLAYBACK] Started: ${movie.name} at ${entry.startedAt}`);

  res.json({
    success: true,
    message: `Playback started for ${movie.name}`,
    session: entry,
    streamUrl: movie.streamUrl
  });
});

app.post('/stop/:movieId', (req, res) => {
  const movieId = parseInt(req.params.movieId);
  const movie = movies.find(m => m.id === movieId);
  if (movie) movie.status = 'available';
  res.json({ success: true, message: 'Playback stopped' });
});

app.get('/playback-log', (req, res) => {
  res.json({ success: true, data: playbackLog });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`🎬 Netflix API running on http://localhost:${PORT}`));
