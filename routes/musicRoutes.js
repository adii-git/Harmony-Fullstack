// routes/musicRoutes.js - API routes for music endpoints
const express = require('express');
const { getMusic, addSong } = require('../controllers/musicController');

const router = express.Router();

// GET /api/music?mood=Happy - Get songs by mood
router.get('/music', getMusic);

// POST /api/music - Add new song
router.post('/music', addSong);

module.exports = router;

