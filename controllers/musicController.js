// controllers/musicController.js - Business logic layer for music API
const Song = require('../models/musicModel');

/**
 * Get songs by mood from MongoDB
 */
const getMusic = async (req, res) => {
  try {
    const mood = req.query.mood || 'Happy';
    
    const songs = await Song.find({ mood }).lean().limit(20);
    
    res.json({
      success: true,
      mood,
      count: songs.length,
      songs: songs.map(song => ({
        id: song._id,
        title: song.title,
        artist: song.artist,
        audioUrl: song.audioUrl,
        duration: song.duration,
        coverImage: song.coverImage
      }))
    });
  } catch (error) {
    console.error('Get music error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch music from database'
    });
  }
};

/**
 * Add new song (for admin/seed)
 */
const addSong = async (req, res) => {
  try {
    const song = new Song(req.body);
    await song.save();
    
    res.status(201).json({
      success: true,
      message: 'Song added successfully',
      song
    });
  } catch (error) {
    console.error('Add song error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = { getMusic, addSong };

