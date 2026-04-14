import { useState, useRef, useEffect } from 'react'

const AudioPlayer = ({ song }) => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.5)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song.audioUrl) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const loadedMetadata = () => setDuration(audio.duration)

    audio.volume = volume
    audio.src = song.audioUrl
    audio.load()
    
    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', loadedMetadata)
    audio.addEventListener('ended', nextSong)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', loadedMetadata)
      audio.removeEventListener('ended', nextSong)
    }
  }, [song, volume])

  const togglePlay = () => {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const changeVolume = (e) => {
    const newVolume = e.target.value
    setVolume(newVolume)
  }

  const changeProgress = (e) => {
    const audio = audioRef.current
    const progress = e.currentTarget
    const clickX = e.nativeEvent.offsetX
    const width = progress.clientWidth
    const duration = audio.duration
    audio.currentTime = (clickX / width) * duration
  }

  const nextSong = () => {
    // Implement playlist logic here
    setIsPlaying(false)
  }

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="audio-player">
      <div className="player-info">
        <div className="player-cover">
          🎵
        </div>
        <div>
          <div className="player-title">{song.title}</div>
          <div className="player-artist">{song.artist}</div>
        </div>
      </div>

      <div className="controls">
        <button className="control-btn" onClick={nextSong}>
          ⏮️
        </button>
        <button className={`control-btn play-btn`} onClick={togglePlay}>
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <button className="control-btn" onClick={nextSong}>
          ⏭️
        </button>
      </div>

      <div 
        className="progress-container"
        onClick={changeProgress}
      >
        <div 
          className="progress-bar"
          style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
        />
      </div>

      <div className="time-display">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      <div className="volume-control">
        <span>🔊</span>
        <input 
          type="range" 
          min="0" max="1" step="0.01"
          value={volume}
          onChange={changeVolume}
        />
      </div>
    </div>
  )
}

export default AudioPlayer

