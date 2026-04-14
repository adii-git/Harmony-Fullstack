const MoodSelector = ({ mood, onMoodChange, loading }) => {
  const moods = [
    { value: 'Happy', emoji: '😊', label: 'Happy Vibes' },
    { value: 'Sad', emoji: '😢', label: 'Sad Moments' },
    { value: 'Relaxed', emoji: '😌', label: 'Chill Mode' }
  ]

  return (
    <div className="mood-selector">
      <div className="mood-buttons">
        {moods.map(({ value, emoji, label }) => (
          <button
            key={value}
            className={`mood-btn ${mood === value ? 'active' : ''}`}
            onClick={() => onMoodChange(value)}
            disabled={loading}
          >
            <span className="emoji">{emoji}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
      {loading && <div className="loading">Loading {mood} vibes... 🎵</div>}
    </div>
  )
}

export default MoodSelector

