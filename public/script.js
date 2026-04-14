// script.js - Frontend logic
const moodSelect = document.getElementById('moodSelect');
const fetchBtn = document.getElementById('fetchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const songsList = document.getElementById('songsList');

fetchBtn.addEventListener('click', fetchMusic);

async function fetchMusic() {
    const mood = moodSelect.value;
    showLoading();
    hideError();
    songsList.innerHTML = '';
    
    try {
        const response = await fetch(`/api/music?mood=${mood}`);
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        if (data.success) {
            displaySongs(data.songs, data.mood);
        } else {
            showError(data.error);
        }
    } catch (err) {
        showError('Connection failed. Is server running?');
    }
}

function displaySongs(songs, mood) {
    hideLoading();
    const emojis = {Happy: '😊', Sad: '😢', Relaxed: '😌'};
    songsList.innerHTML = `
        <h3>${emojis[mood]} ${mood} (${songs.length} songs)</h3>
        ${songs.map(song => `
            <div class="song-card">
                <div class="song-title">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
        `).join('')}
    `;
}

function showLoading() { loading.classList.remove('hidden'); }
function hideLoading() { loading.classList.add('hidden'); }
function showError(msg) { 
    hideLoading(); 
    error.textContent = msg; 
    error.classList.remove('hidden'); 
}
function hideError() { error.classList.add('hidden'); }

// Auto load Happy songs
window.addEventListener('load', () => fetchMusic());

