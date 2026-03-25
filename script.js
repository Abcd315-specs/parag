document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('background-music');
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeDisplay = document.getElementById('current-time');
    const totalTimeDisplay = document.getElementById('total-time');
    const signatureInput = document.getElementById('signature');
    
    // Auto-play music when letter appears
    setTimeout(() => {
        audio.play().then(() => {
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'flex';
        }).catch(error => {
            console.log('Audio play failed:', error);
        });
    }, 2000);
    
    // Music controls
    playBtn.addEventListener('click', function() {
        audio.play().then(() => {
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'flex';
        }).catch(error => {
            console.log('Audio play failed:', error);
            alert('Please add a music file named "music.mp3" to enable background music');
        });
    });
    
    pauseBtn.addEventListener('click', function() {
        audio.pause();
        pauseBtn.style.display = 'none';
        playBtn.style.display = 'flex';
    });
    
    volumeSlider.addEventListener('input', function() {
        audio.volume = this.value / 100;
    });
    
    // Progress bar controls
    progressBar.addEventListener('input', function() {
        const seekTime = (this.value / 100) * audio.duration;
        audio.currentTime = seekTime;
    });
    
    // Update progress bar and time display
    audio.addEventListener('timeupdate', function() {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressBar.value = progress;
            
            currentTimeDisplay.textContent = formatTime(audio.currentTime);
            totalTimeDisplay.textContent = formatTime(audio.duration);
        }
    });
    
    audio.addEventListener('loadedmetadata', function() {
        totalTimeDisplay.textContent = formatTime(audio.duration);
    });
    
    audio.addEventListener('ended', function() {
        pauseBtn.style.display = 'none';
        playBtn.style.display = 'flex';
        progressBar.value = 0;
        currentTimeDisplay.textContent = '0:00';
    });
    
    // Format time helper function
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }
    
    // Set initial volume
    audio.volume = 0.5;
    
    // Add some romantic floating hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.cssText = `
            position: fixed;
            color: rgba(214, 51, 132, 0.6);
            font-size: 20px;
            pointer-events: none;
            z-index: 999;
            animation: float 4s ease-in-out;
            left: ${Math.random() * 100}%;
            bottom: -50px;
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            document.body.removeChild(heart);
        }, 4000);
    }
    
    // Add floating hearts animation
    const heartStyle = document.createElement('style');
    heartStyle.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(heartStyle);
    
    // Create hearts periodically
    setInterval(createHeart, 3000);
    
    // Initial pause button state
    pauseBtn.style.display = 'none';
});
