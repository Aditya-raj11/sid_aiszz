/* ==========================================================================
   1ST ANNIVERSARY ANIMATED FLIPBOOK SCRAPBOOK SCRIPT - SID & AISHWARA ❤️
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Variables ---
    let currentPage = 0;
    const pages = document.querySelectorAll('.page');
    const totalPages = pages.length;
    let isFlipping = false;
    
    // Audio State
    let isMusicPlaying = false;
    let audioCtx = null;
    let musicInterval = null;
    let currentSongIndex = 0;

    // Bollywood Songs Database & Vibe Info
    const bollywoodPlaylist = [
        { title: "Kesariya - Brahmāstra", vibe: "Sunset Gold Love", speed: 1.0, basePitch: 329.63 }, // E4
        { title: "Tum Se Hi - Jab We Met", vibe: "Acoustic Journey", speed: 0.9, basePitch: 293.66 }, // D4
        { title: "Apna Bana Le - Bhediya", vibe: "Soulful Romance", speed: 0.85, basePitch: 261.63 }, // C4
        { title: "Dekha Tenu Pehli Pehli Baar", vibe: "First Look Nostalgia", speed: 0.95, basePitch: 349.23 }, // F4
        { title: "Raataan Lambiyan - Shershaah", vibe: "Late Night Stargazing", speed: 0.88, basePitch: 220.00 } // A3
    ];

    // Wishes Database for Generator
    const bestFriendWishes = [
        "Happy 1st Anniversary Sid & Aishwarya! May your love keep growing stronger and sweeter every single day! ❤️",
        "To my two closest friends: Wishing you endless laughter, delicious food dates, and a lifetime of adventures together! 🥂✨",
        "From the first photo I ever took of you two to this 1st anniversary, seeing your journey together has been pure magic! 📸💖",
        "May your bond be as strong as your stone-paper-scissors food battles! Happy 1st Anniversary! 🍕🎉",
        "Happy 1st Anniversary Sid & Aish! Here's to 365 days of love, and a million more to come! 🌟❤️"
    ];
    let wishIndex = 0;

    // Initialize 3D Z-index stack
    setupPages();

    function setupPages() {
        pages.forEach((page, index) => {
            page.style.zIndex = totalPages - index;
        });
        updatePageIndicator();
    }

    // --- Page Flip Engine ---
    function flipToPage(targetPage) {
        if (isFlipping || targetPage < 0 || targetPage >= totalPages) return;
        isFlipping = true;

        playPageFlipSound();

        const direction = targetPage > currentPage ? 'next' : 'prev';

        if (direction === 'next') {
            for (let i = currentPage; i < targetPage; i++) {
                const pageToFlip = pages[i];
                if (pageToFlip) {
                    pageToFlip.style.transform = 'rotateY(-180deg)';
                    pageToFlip.style.zIndex = i + 1;
                }
            }
        } else {
            for (let i = currentPage - 1; i >= targetPage; i--) {
                const pageToFlip = pages[i];
                if (pageToFlip) {
                    pageToFlip.style.transform = 'rotateY(0deg)';
                    pageToFlip.style.zIndex = totalPages - i;
                }
            }
        }

        currentPage = targetPage;
        updatePageIndicator();

        setTimeout(() => {
            isFlipping = false;
        }, 600);
    }

    function updatePageIndicator() {
        const indicator = document.getElementById('current-page-num');
        if (indicator) {
            if (currentPage === 0) {
                indicator.textContent = 'Cover Page';
            } else if (currentPage === totalPages - 1) {
                indicator.textContent = 'Back Cover';
            } else {
                indicator.textContent = `Page ${currentPage}`;
            }
        }
    }

    // --- Navigation Button Controls ---
    document.getElementById('btn-next-page').addEventListener('click', () => {
        if (currentPage < totalPages - 1) {
            flipToPage(currentPage + (window.innerWidth <= 950 ? 1 : 2));
        }
    });

    document.getElementById('btn-prev-page').addEventListener('click', () => {
        if (currentPage > 0) {
            flipToPage(currentPage - (window.innerWidth <= 950 ? 1 : 2));
        }
    });

    document.getElementById('btn-open-book').addEventListener('click', () => {
        flipToPage(1);
    });

    document.getElementById('btn-restart-book').addEventListener('click', () => {
        flipToPage(0);
    });

    // Keyboard Arrow Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            if (currentPage < totalPages - 1) flipToPage(currentPage + (window.innerWidth <= 950 ? 1 : 2));
        } else if (e.key === 'ArrowLeft') {
            if (currentPage > 0) flipToPage(currentPage - (window.innerWidth <= 950 ? 1 : 2));
        }
    });

    // Table of Contents Dropdown Menu
    const btnToc = document.getElementById('btn-toc');
    const tocMenu = document.getElementById('toc-menu');

    btnToc.addEventListener('click', (e) => {
        e.stopPropagation();
        tocMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        tocMenu.classList.remove('show');
    });

    tocMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = parseInt(link.getAttribute('data-page'));
            flipToPage(target);
            tocMenu.classList.remove('show');
        });
    });

    // --- Organic Web Audio Synthesizer (Page Flip & Ambient Music) ---
    function initAudioContext() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    function playPageFlipSound() {
        try {
            initAudioContext();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            // Noise / soft flutter synth
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(150, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);

            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + 0.15);
        } catch (e) {
            console.log("Audio play error:", e);
        }
    }

    // Ambient Romance Chords Synthesizer for Background Music
    function startRomanticAudio() {
        initAudioContext();
        if (isMusicPlaying) return;
        isMusicPlaying = true;
        document.getElementById('btn-play-music').classList.add('playing');
        
        let step = 0;
        const currentSong = bollywoodPlaylist[currentSongIndex];
        document.getElementById('song-title').textContent = currentSong.title;

        // Play gentle harmonic romance chord progression
        musicInterval = setInterval(() => {
            if (!isMusicPlaying) return;
            playRomanceNote(currentSong.basePitch, step);
            step = (step + 1) % 8;
            
            // Update progress bar UI
            const progressBar = document.getElementById('music-progress');
            if (progressBar) {
                let currentWidth = parseFloat(progressBar.style.width || '0');
                progressBar.style.width = ((currentWidth + 2) % 100) + '%';
            }
        }, 600 * currentSong.speed);
    }

    function stopRomanticAudio() {
        isMusicPlaying = false;
        if (musicInterval) clearInterval(musicInterval);
        document.getElementById('btn-play-music').classList.remove('playing');
    }

    function playRomanceNote(baseFreq, step) {
        try {
            const offsets = [0, 4, 7, 11, 12, 14, 16, 19]; // Romantic major 7th / 9th arpeggio
            const semitone = offsets[step % offsets.length];
            const freq = baseFreq * Math.pow(2, semitone / 12);

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + 0.5);
        } catch (e) {}
    }

    // Music Player Controls
    const btnPlayMusic = document.getElementById('btn-play-music');
    btnPlayMusic.addEventListener('click', () => {
        if (isMusicPlaying) {
            stopRomanticAudio();
        } else {
            startRomanticAudio();
        }
    });

    const btnNextSong = document.getElementById('btn-next-song');
    btnNextSong.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex + 1) % bollywoodPlaylist.length;
        if (isMusicPlaying) {
            stopRomanticAudio();
            startRomanticAudio();
        } else {
            document.getElementById('song-title').textContent = bollywoodPlaylist[currentSongIndex].title;
        }
        updatePlaylistUI();
    });

    // Playlist Item Clicking
    const playlistItems = document.querySelectorAll('.playlist-item');
    playlistItems.forEach(item => {
        item.addEventListener('click', () => {
            const songIdx = parseInt(item.getAttribute('data-song'));
            currentSongIndex = songIdx;
            if (isMusicPlaying) {
                stopRomanticAudio();
                startRomanticAudio();
            } else {
                document.getElementById('song-title').textContent = bollywoodPlaylist[currentSongIndex].title;
                startRomanticAudio();
            }
            updatePlaylistUI();
        });
    });

    function updatePlaylistUI() {
        playlistItems.forEach((item, idx) => {
            if (idx === currentSongIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // --- Wish Generator ---
    const btnNextWish = document.getElementById('btn-next-wish');
    const wishBox = document.getElementById('wish-box');

    if (btnNextWish && wishBox) {
        btnNextWish.addEventListener('click', () => {
            wishIndex = (wishIndex + 1) % bestFriendWishes.length;
            wishBox.style.opacity = '0';
            setTimeout(() => {
                wishBox.textContent = bestFriendWishes[wishIndex];
                wishBox.style.opacity = '1';
            }, 200);
        });
    }

    // Secret Envelope Click Toggle
    const btnOpenEnvelope = document.getElementById('btn-open-envelope');
    const envelopeText = document.getElementById('envelope-text');
    if (btnOpenEnvelope && envelopeText) {
        btnOpenEnvelope.addEventListener('click', () => {
            envelopeText.classList.toggle('hidden');
        });
    }

    // --- Lightbox Modal for Photo Zooming ---
    const modal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const btnCloseLightbox = document.getElementById('btn-close-lightbox');

    document.querySelectorAll('[data-img]').forEach(element => {
        element.addEventListener('click', (e) => {
            e.stopPropagation();
            const imgSrc = element.getAttribute('data-img');
            const captionText = element.querySelector('.caption')?.textContent || element.getAttribute('alt') || 'Sid & Aishwarya Memory';

            lightboxImg.src = imgSrc;
            lightboxCaption.textContent = captionText;
            modal.classList.remove('hidden');
        });
    });

    if (btnCloseLightbox) {
        btnCloseLightbox.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Fullscreen Toggle
    const btnFullscreen = document.getElementById('btn-fullscreen');
    if (btnFullscreen) {
        btnFullscreen.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        });
    }

    // --- Floating Particle Canvas System (Hearts & Sparkles) ---
    let particlesEnabled = true;
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 20;
            this.size = Math.random() * 12 + 6;
            this.speedY = Math.random() * 1.2 + 0.4;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.opacity = Math.random() * 0.7 + 0.3;
            this.color = Math.random() > 0.4 ? '#E68A8A' : '#D4A373';
            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = (Math.random() - 0.5) * 0.02;
        }
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotSpeed;
            if (this.y < -30) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;

            // Draw Heart Shape
            ctx.beginPath();
            const topCurveHeight = this.size * 0.3;
            ctx.moveTo(0, topCurveHeight);
            ctx.bezierCurveTo(
                0, 0, 
                -this.size / 2, 0, 
                -this.size / 2, topCurveHeight
            );
            ctx.bezierCurveTo(
                -this.size / 2, (this.size + topCurveHeight) / 2, 
                0, this.size, 
                0, this.size
            );
            ctx.bezierCurveTo(
                0, this.size, 
                this.size / 2, (this.size + topCurveHeight) / 2, 
                this.size / 2, topCurveHeight
            );
            ctx.bezierCurveTo(
                this.size / 2, 0, 
                0, 0, 
                0, topCurveHeight
            );
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }

    const particleArray = Array.from({ length: 25 }, () => new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (particlesEnabled) {
            particleArray.forEach(p => {
                p.update();
                p.draw();
            });
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    document.getElementById('btn-toggle-particles').addEventListener('click', () => {
        particlesEnabled = !particlesEnabled;
        document.getElementById('btn-toggle-particles').style.opacity = particlesEnabled ? '1' : '0.4';
    });
});
