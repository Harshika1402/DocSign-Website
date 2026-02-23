/**
 * Product Demo Video Controls
 * Handles play/pause interactions for demo videos
 */

document.addEventListener('DOMContentLoaded', function () {
    // Get all play buttons
    const playButtons = document.querySelectorAll('.play-button');

    playButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            // Get the video wrapper and video element
            const videoWrapper = this.closest('.video-wrapper');
            const video = videoWrapper.querySelector('.demo-video');
            const overlay = videoWrapper.querySelector('.play-button-overlay');

            // Check if video has a valid source
            const videoSource = video.querySelector('source');
            if (!videoSource || videoSource.src === '#' || videoSource.src === '') {
                // No valid video source - show alert or handle gracefully
                console.log('Video source not configured');

                // Optional: Add a visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);

                return;
            }

            // Play the video
            if (video.paused) {
                video.play().then(() => {
                    // Hide overlay
                    overlay.classList.add('hidden');
                    videoWrapper.classList.add('playing');

                    // Analytics hook (optional)
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'video_play', {
                            'event_category': 'engagement',
                            'event_label': video.getAttribute('poster') || 'demo_video'
                        });
                    }
                }).catch(error => {
                    console.error('Error playing video:', error);
                });
            }
        });
    });

    // Handle video click to pause
    const videos = document.querySelectorAll('.demo-video');
    videos.forEach(video => {
        video.addEventListener('click', function () {
            if (!this.paused) {
                this.pause();
                const videoWrapper = this.closest('.video-wrapper');
                const overlay = videoWrapper.querySelector('.play-button-overlay');
                overlay.classList.remove('hidden');
                videoWrapper.classList.remove('playing');
            }
        });

        // Handle video end
        video.addEventListener('ended', function () {
            const videoWrapper = this.closest('.video-wrapper');
            const overlay = videoWrapper.querySelector('.play-button-overlay');
            overlay.classList.remove('hidden');
            videoWrapper.classList.remove('playing');
            this.currentTime = 0;
        });
    });

    // Lazy loading for videos
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
    };

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const video = entry.target;
                const source = video.querySelector('source');

                // Load video when it comes into view
                if (source && source.dataset.src) {
                    source.src = source.dataset.src;
                    video.load();
                }

                videoObserver.unobserve(video);
            }
        });
    }, observerOptions);

    // Observe all demo videos
    videos.forEach(video => {
        videoObserver.observe(video);
    });
});
