// MoodFlow / KU-Play App JavaScript
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // Helper for safe storage access under file:// protocol
  // ==========================================
  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("localStorage access blocked under file:// protocol:", e);
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("localStorage write blocked under file:// protocol:", e);
    }
  }

  // ==========================================
  // State Variables
  // ==========================================
  let selectedMood = null;
  let myPlaylist = [];
  try {
    const saved = safeGetItem("kuPlay_playlist");
    myPlaylist = saved ? JSON.parse(saved) : [];
  } catch (e) {
    myPlaylist = [];
  }
  
  let currentSong = null;
  let isPlaying = false;
  let currentTime = 0;
  const songDuration = 180; // Fixed duration 3 minutes for simulation
  let playerInterval = null;
  let currentTheme = safeGetItem("kuPlay_theme") || "matcha-light";

  // Web Audio API Synthesizer (Ambient Pad)
  let audioCtx = null;
  let synthInterval = null;
  let isMuted = true;
  let synthNodes = [];

  // Canvas Visualizer
  const visualizerCanvas = document.getElementById("visualizer");
  const canvasCtx = visualizerCanvas.getContext("2d");
  let visualizerAnimationId = null;

  // Set initial theme
  document.documentElement.setAttribute("data-theme", currentTheme);
  const themeBtns = document.querySelectorAll(".theme-btn");
  themeBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === currentTheme);
  });

  // Render initial playlist count
  updatePlaylistBadge();
  renderPlaylist();

  // ==========================================
  // DOM Elements
  // ==========================================
  const moodBtns = document.querySelectorAll(".mood-tag-btn");
  const recommendBtn = document.getElementById("recommend-btn");
  const resultsGrid = document.getElementById("results-grid");
  const resultsCountText = document.getElementById("results-count-text");
  const toastAlert = document.getElementById("toast-alert");
  
  // Modal Elements
  const modalOverlay = document.getElementById("modal-overlay");
  const modalCloseBtn = document.getElementById("modal-close");
  
  // Player Elements
  const playerBar = document.getElementById("player-bar");
  const playerCover = document.getElementById("player-cover");
  const playerTitle = document.getElementById("player-title");
  const playerArtist = document.getElementById("player-artist");
  const playBtn = document.getElementById("player-play-btn");
  const playTimeCurrent = document.getElementById("play-time-current");
  const playTimeTotal = document.getElementById("play-time-total");
  const progressFill = document.getElementById("progress-fill");
  const progressTrack = document.getElementById("progress-track");
  const volumeSlider = document.getElementById("volume-slider");
  const volumeIcon = document.getElementById("volume-icon");

  // Playlist Sidebar Elements
  const playlistItemsContainer = document.getElementById("playlist-items");

  // ==========================================
  // Theme Switching
  // ==========================================
  themeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.theme;
      document.documentElement.setAttribute("data-theme", theme);
      safeSetItem("kuPlay_theme", theme);
      currentTheme = theme;
      
      themeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // ==========================================
  // Mood Selection Logic & Immediate Recommendation
  // ==========================================
  moodBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle selection
      if (btn.classList.contains("selected")) {
        btn.classList.remove("selected");
        selectedMood = null;
        showInitialState();
      } else {
        moodBtns.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedMood = btn.dataset.mood;
        triggerRecommendation();
      }
    });
  });

  // Recommend Button Logic (as a refresh action)
  recommendBtn.addEventListener("click", () => {
    if (!selectedMood) {
      showToast("⚠️ 기분이나 상황 태그를 먼저 선택해 주세요!");
      return;
    }
    triggerRecommendation();
  });

  function triggerRecommendation() {
    if (!window.songs) {
      showToast("⚠️ 곡 데이터베이스를 불러오지 못했습니다.");
      return;
    }
    
    const matchedSongs = window.songs.filter(song => song.mood.includes(selectedMood));
    
    // Display results
    renderRecommendationResults(matchedSongs);
    
    // Smooth scroll to results
    document.getElementById("results-section").scrollIntoView({ behavior: "smooth" });
  }

  function showInitialState() {
    resultsCountText.textContent = "태그를 선택하고 추천을 받아보세요.";
    resultsGrid.innerHTML = `
      <div class="empty-state">
        <div class="icon">🎵</div>
        <h3>준비 완료!</h3>
        <p>위에서 기분이나 상황 태그를 선택하면 딱 맞는 노래 리스트를 실시간으로 선곡해 드립니다.</p>
      </div>
    `;
  }

  // Custom Toast Alert
  function showToast(message) {
    toastAlert.textContent = message;
    toastAlert.classList.add("active");
    setTimeout(() => {
      toastAlert.classList.remove("active");
    }, 3000);
  }

  // ==========================================
  // Render Recommendation Cards
  // ==========================================
  function renderRecommendationResults(songList) {
    resultsCountText.textContent = `총 ${songList.length}곡의 추천 음악`;
    
    if (songList.length === 0) {
      resultsGrid.innerHTML = `
        <div class="empty-state">
          <div class="icon">🔍</div>
          <h3>추천할 음악을 찾지 못했습니다</h3>
          <p>다른 태그를 선택한 후 다시 시도해 주세요.</p>
        </div>
      `;
      return;
    }
    
    resultsGrid.innerHTML = songList.map(song => {
      const isAdded = myPlaylist.includes(song.id);
      return `
        <div class="song-card" data-song-id="${song.id}">
          <div class="song-card-cover-container">
            <img src="${song.cover}" alt="${song.title}" class="song-card-cover" loading="lazy">
            <div class="cover-overlay">
              <button class="play-hover-btn" onclick="playSongFromCard(${song.id})">▶</button>
            </div>
          </div>
          <div class="song-card-info">
            <div class="song-card-title">${song.title}</div>
            <div class="song-card-artist">${song.artist}</div>
          </div>
          <div class="song-card-actions">
            <span class="song-tag">#${song.mood[0]}</span>
            <div class="song-action-btns">
              <button class="icon-action-btn heart-btn ${isAdded ? 'added' : ''}" onclick="togglePlaylist(${song.id}, this)">
                ♥
              </button>
              <button class="icon-action-btn info-btn" onclick="openStoryModal(${song.id})">
                ?
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // Playlist Management
  // ==========================================
  window.togglePlaylist = function(songId, buttonElement) {
    const index = myPlaylist.indexOf(songId);
    if (index > -1) {
      // Remove
      myPlaylist.splice(index, 1);
      if (buttonElement) buttonElement.classList.remove("added");
      showToast("내 보관함에서 삭제되었습니다.");
    } else {
      // Add
      myPlaylist.push(songId);
      if (buttonElement) buttonElement.classList.add("added");
      showToast("내 보관함에 추가되었습니다!");
    }
    
    safeSetItem("kuPlay_playlist", JSON.stringify(myPlaylist));
    updatePlaylistBadge();
    renderPlaylist();
    
    // Update recommendation grid cards too if they exist
    const cards = document.querySelectorAll(`.song-card[data-song-id="${songId}"] .heart-btn`);
    cards.forEach(cardBtn => {
      if (index > -1) {
        cardBtn.classList.remove("added");
      } else {
        cardBtn.classList.add("added");
      }
    });
  };

  function updatePlaylistBadge() {
    const badge = document.getElementById("playlist-count");
    if (badge) {
      badge.textContent = myPlaylist.length;
    }
  }

  function renderPlaylist() {
    if (myPlaylist.length === 0) {
      playlistItemsContainer.innerHTML = `
        <div class="playlist-empty">
          <div style="font-size: 2rem;">🎵</div>
          <p>보관함이 비어 있습니다.<br>추천 카드에서 ♥ 버튼을 눌러 담아보세요!</p>
        </div>
      `;
      return;
    }
    
    playlistItemsContainer.innerHTML = myPlaylist.map(id => {
      const song = window.songs.find(s => s.id === id);
      if (!song) return '';
      return `
        <div class="playlist-item">
          <img src="${song.cover}" alt="${song.title}" class="playlist-item-cover">
          <div class="playlist-item-info">
            <div class="playlist-item-title">${song.title}</div>
            <div class="playlist-item-artist">${song.artist}</div>
          </div>
          <button class="playlist-item-delete" onclick="togglePlaylist(${song.id})">×</button>
        </div>
      `;
    }).join('');
  }

  // ==========================================
  // Story Modal (팝업창)
  // ==========================================
  window.openStoryModal = function(songId) {
    const song = window.songs.find(s => s.id === songId);
    if (!song) return;

    // Fill details
    document.getElementById("modal-cover").src = song.cover;
    document.getElementById("modal-title").textContent = song.title;
    document.getElementById("modal-artist").textContent = song.artist;
    
    // Tags
    const tagsWrapper = document.getElementById("modal-tags-wrapper");
    tagsWrapper.innerHTML = song.mood.map(tag => `<span class="song-tag">#${tag}</span>`).join('');
    
    // Story Text
    document.getElementById("modal-story-text").textContent = song.story;
    
    document.getElementById("modal-yt-link").href = song.youtubeUrl;
    document.getElementById("modal-spotify-link").href = song.spotifyUrl;
    document.getElementById("modal-apple-link").href = song.appleMusicUrl;
    
    // Open modal
    modalOverlay.classList.add("active");
  };

  modalCloseBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  function closeModal() {
    modalOverlay.classList.remove("active");
  }

  // ==========================================
  // Audio Player Simulation & Web Audio API
  // ==========================================
  window.playSongFromCard = function(songId) {
    const song = window.songs.find(s => s.id === songId);
    if (!song) return;
    
    currentSong = song;
    currentTime = 0;
    
    // Update player panel metadata
    playerCover.src = song.cover;
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;
    
    // Show player bar
    playerBar.classList.add("active");
    
    // Play audio
    startPlayer();
  };

  function startPlayer() {
    isPlaying = true;
    playBtn.textContent = "⏸";
    
    // Setup timeline ticker
    if (playerInterval) clearInterval(playerInterval);
    playerInterval = setInterval(() => {
      if (currentTime < songDuration) {
        currentTime++;
        updatePlayerUI();
      } else {
        // Loop or stop
        currentTime = 0;
        updatePlayerUI();
      }
    }, 1000);
    
    // Web Audio Synthesizer triggers
    initAudioContext();
    startSynthProgression();

    // Trigger Visualizer Loop
    if (!visualizerAnimationId) {
      drawVisualizer();
    }
  }

  function pausePlayer() {
    isPlaying = false;
    playBtn.textContent = "▶";
    if (playerInterval) clearInterval(playerInterval);
    stopSynth();
  }

  playBtn.addEventListener("click", () => {
    if (!currentSong) return;
    if (isPlaying) {
      pausePlayer();
    } else {
      startPlayer();
    }
  });

  function updatePlayerUI() {
    playTimeCurrent.textContent = formatTime(currentTime);
    playTimeTotal.textContent = formatTime(songDuration);
    
    const percentage = (currentTime / songDuration) * 100;
    progressFill.style.width = `${percentage}%`;
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  // Seek Progress bar
  progressTrack.addEventListener("click", (e) => {
    if (!currentSong) return;
    const rect = progressTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newPercentage = clickX / width;
    
    currentTime = Math.floor(newPercentage * songDuration);
    updatePlayerUI();
    
    // Reset synth sound to match time jump
    if (isPlaying) {
      stopSynth();
      startSynthProgression();
    }
  });

  // Volume & Mute simulation
  volumeSlider.addEventListener("input", (e) => {
    const volume = parseFloat(e.target.value);
    
    if (volume === 0) {
      volumeIcon.textContent = "🔇";
      isMuted = true;
      stopSynth();
    } else {
      isMuted = false;
      volumeIcon.textContent = volume < 0.5 ? "🔉" : "🔊";
      
      // Update synthesizer gains
      updateSynthVolume(volume);
      
      // If synth is not active but should be
      if (isPlaying && synthNodes.length === 0) {
        startSynthProgression();
      }
    }
  });

  volumeIcon.addEventListener("click", () => {
    if (!isMuted) {
      volumeSlider.value = 0;
      volumeIcon.textContent = "🔇";
      isMuted = true;
      stopSynth();
    } else {
      volumeSlider.value = 0.5;
      volumeIcon.textContent = "🔉";
      isMuted = false;
      if (isPlaying) {
        startSynthProgression();
        updateSynthVolume(0.5);
      }
    }
  });

  // ==========================================
  // Web Audio Ambient Synthesizer
  // ==========================================
  function initAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function startSynthProgression() {
    if (isMuted || !audioCtx) return;
    
    // Clear any existing synth interval
    if (synthInterval) clearInterval(synthInterval);
    
    // Frequencies for a beautiful ambient chord progression (Lofi chords)
    // Cmaj9 -> Am9 -> Fmaj7 -> G11
    const chordProgression = [
      [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9 (C3, E3, G3, B3, D4)
      [110.00, 146.83, 164.81, 196.00, 261.63], // Am9 (A2, D3, E3, G3, C4)
      [87.31, 130.81, 174.61, 220.00, 261.63],  // Fmaj7 (F2, C3, F3, A3, C4)
      [98.00, 146.83, 196.00, 246.94, 293.66]   // G11 (G2, D3, G3, B3, D4)
    ];

    let chordIndex = 0;
    
    // Play first chord immediately
    playChord(chordProgression[chordIndex]);
    
    // Chord loops every 4 seconds
    synthInterval = setInterval(() => {
      chordIndex = (chordIndex + 1) % chordProgression.length;
      playChord(chordProgression[chordIndex]);
    }, 4000);
  }

  function playChord(frequencies) {
    if (!audioCtx || isMuted) return;
    
    // Fade out previous notes slowly
    fadePreviousNodes();

    const vol = parseFloat(volumeSlider.value);
    const now = audioCtx.currentTime;
    
    // Master Low Pass Filter for lofi warm sound
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(500, now);
    filter.Q.setValueAtTime(1, now);
    filter.connect(audioCtx.destination);
    
    frequencies.forEach((freq, i) => {
      // Oscillators (warm triangle wave + soft sine)
      const osc = audioCtx.createOscillator();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      
      // Node Gain for envelope
      const gainNode = audioCtx.createGain();
      
      // Soft attack (slow fade in)
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(vol * 0.05, now + 1.5); // very soft
      
      osc.connect(gainNode);
      gainNode.connect(filter);
      
      osc.start(now);
      
      synthNodes.push({ osc, gainNode, stopTime: now + 4.5 });
    });
  }

  function fadePreviousNodes() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    
    synthNodes.forEach(node => {
      node.gainNode.gain.cancelScheduledValues(now);
      node.gainNode.gain.setValueAtTime(node.gainNode.gain.value, now);
      node.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      
      setTimeout(() => {
        try {
          node.osc.stop();
          node.osc.disconnect();
          node.gainNode.disconnect();
        } catch(e) {}
      }, 1500);
    });
    
    synthNodes = [];
  }

  function updateSynthVolume(volume) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    synthNodes.forEach(node => {
      node.gainNode.gain.setValueAtTime(node.gainNode.gain.value, now);
      node.gainNode.gain.linearRampToValueAtTime(volume * 0.05, now + 0.1);
    });
  }

  function stopSynth() {
    if (synthInterval) clearInterval(synthInterval);
    fadePreviousNodes();
  }

  // ==========================================
  // Canvas Visualizer Drawing Loop
  // ==========================================
  function drawVisualizer() {
    visualizerAnimationId = requestAnimationFrame(drawVisualizer);
    
    const width = visualizerCanvas.width;
    const height = visualizerCanvas.height;
    
    canvasCtx.clearRect(0, 0, width, height);
    
    // Retrieve CSS colors based on active theme
    const style = getComputedStyle(document.documentElement);
    const primaryColor = style.getPropertyValue('--primary').trim() || "#5c8d50";
    
    canvasCtx.fillStyle = primaryColor;
    
    const barCount = 10;
    const barWidth = Math.ceil(width / barCount) - 2;
    
    for (let i = 0; i < barCount; i++) {
      let barHeight = 0;
      
      if (isPlaying) {
        // High frequency animation simulation
        const timeFactor = Date.now() * 0.004;
        barHeight = Math.sin(i * 0.5 + timeFactor) * 8 + Math.cos(i * 0.8 - timeFactor) * 4 + 16;
        barHeight = Math.max(2, barHeight);
      } else {
        // flatline slowly fading
        barHeight = 2;
      }
      
      const x = i * (barWidth + 2);
      const y = height - barHeight;
      
      canvasCtx.fillRect(x, y, barWidth, barHeight);
    }
  }
});
