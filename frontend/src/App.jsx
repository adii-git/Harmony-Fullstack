import { useState, useEffect } from 'react'
import MoodSelector from './components/MoodSelector'
import SongList from './components/SongList'
import AudioPlayer from './components/AudioPlayer'
import './App.css'

function App() {
  const [mood, setMood] = useState('Happy')
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [currentSong, setCurrentSong] = useState(null)

  const fetchSongs = async (selectedMood) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(`/api/music?mood=${selectedMood}`)
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      if (data.success) {
        setSongs(data.songs)
        setMood(selectedMood)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSongs(mood)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app">
      <header>
        <h1>🎵 Harmony Heal</h1>
        <p>Advanced Mood-Based Music Player</p>
      </header>
      
      <MoodSelector 
        mood={mood} 
        onMoodChange={fetchSongs} 
        loading={loading}
      />
      
      {error && <div className="error">{error}</div>}
      
      <SongList 
        songs={songs} 
        currentSong={currentSong}
        onSongSelect={setCurrentSong}
      />
      
      {currentSong && (
        <AudioPlayer 
          song={currentSong}
        />
      )}
    </div>
  )
}

export default App

