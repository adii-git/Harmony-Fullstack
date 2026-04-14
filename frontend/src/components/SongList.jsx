const SongList = ({ songs, currentSong, onSongSelect }) => {
  if (!songs.length) {
    return <div className="no-songs">No songs found for this mood 😔</div>
  }

  const formatDuration = (seconds) => {
    if (!seconds) return '?:??'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="song-list">
      {songs.map((song) => (
        <div
          key={song.id}
          className={`song-card ${currentSong?.id === song.id ? 'active' : ''}`}
          onClick={() => onSongSelect(song)}
        >
          <div className="song-info">
            <h4>{song.title}</h4>
            <p>{song.artist}</p>
          </div>
          <div className="song-duration">
            {formatDuration(song.duration)}
          </div>
        </div>
      ))}
    </div>
  )
}

export default SongList

