// script.js - Frontend logic for Harmony Heal
// Fetches music from API and displays songs

const moodSelect = document.getElementById('moodSelect');
const fetchBtn = document.getElementById('fetchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const songsList = document.getElementById('songsList');

// Event listener for fetch button
fetchBtn.addEventListener('click', fetchMusic);

async function fetchMusic() {
    const mood = moodSelect.value;
    
    // Show loading
    showLoading();
    hideError();
    songsList.innerHTML = '';
    
    try {
        const response = await fetch(`/api/music?mood=${mood}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch music');
        }
        
        const data = await response.json();
        
        if (data.success) {
            displaySongs(data.songs, data.mood);
        } else {
            showError(data.error || 'Unknown error');
        }
    } catch (err) {
        showError('Network error: ' + err.message);
        console.error('Fetch error:', err);
    }
}

function displaySongs(songs, mood) {
    hideLoading();
    
    if (songs.length === 0) {
        songsList.innerHTML = '<p>No songs found for this mood 😔</p>';
        return;
    }
    
    const moodEmoji = {
        Happy: '😊',
        Sad: '😢',
        Relaxed: '😌'
    };
    
    songsList.innerHTML = `
        <h3>${moodEmoji[mood]} ${mood} Vibes (${songs.length} songs)</h3>
        ${songs.map(song => `
            <div class="song-card">
                <div class="song-title">${song.title}</div>
                <div class="song-artist">by ${song.artist}</div>
            </div>
        `).join('')}
    `;
}

function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    hideLoading();
    error.textContent = message;
    error.classList.remove('hidden');
}

function hideError() {
    error.classList.add('hidden');
}

// Load default songs on page load
window.addEventListener('load', () => {
    fetchMusic();
});
