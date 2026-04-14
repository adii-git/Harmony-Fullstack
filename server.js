// server.js - Main Express server for Advanced Harmony Heal App
// React + MongoDB + Audio Playback
// Runs on localhost:5000, serves API and frontend

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const musicRoutes = require('./routes/musicRoutes');
const Song = require('./models/musicModel');
const defaultSongs = require('./data/defaultSongs');

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

const seedSongsIfEmpty = async () => {
  const existingSongCount = await Song.countDocuments();
  if (existingSongCount > 0) return;

  await Song.insertMany(defaultSongs);
  console.log(`🌱 Seeded ${defaultSongs.length} default songs.`);
};

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected successfully');
    await seedSongsIfEmpty();
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // Original static frontend
app.use('/react', express.static(path.join(__dirname, 'frontend'))); // React app at /react
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // For audio files

// API Routes
app.use('/api', musicRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', mongodb: mongoose.connection.readyState === 1 }));

// Serve frontend for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
}); // Serve original static app at root

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Something went wrong!' });
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('MongoDB connection closed.');
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`🎵 Advanced Harmony Heal server running on http://localhost:${PORT}`);
  console.log(`📱 API endpoint: http://localhost:${PORT}/api/music?mood=Happy`);
  console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
});

