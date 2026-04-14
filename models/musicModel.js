// models/musicModel.js - Mongoose model for mood-based songs
const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  artist: {
    type: String,
    required: true,
    trim: true
  },
  mood: {
    type: String,
    enum: ['Happy', 'Sad', 'Relaxed'],
    required: true
  },
  audioUrl: {
    type: String,
    required: true // Local /uploads/song.mp3 or external URL
  },
  duration: {
    type: Number, // seconds
    default: 0
  },
  coverImage: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Index for fast mood queries
songSchema.index({ mood: 1 });

const Song = mongoose.model('Song', songSchema);

module.exports = Song;

