class Stopwatch {
    constructor() {
        this.startTime = 0;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.lapCount = 0;
        
        this.mainTimeElement = document.getElementById('mainTime');
        this.currentTimeElement = document.getElementById('currentTime');
        this.startBtn = document.getElementById('startBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapTimesContainer = document.getElementById('lapTimes');
        
        this.initEventListeners();
        this.updateDisplay();
    }
    
    initEventListeners() {
        this.startBtn.addEventListener('click', () => this.toggleTimer());
        this.lapBtn.addEventListener('click', () => this.recordLap());
        this.resetBtn.addEventListener('click', () => this.reset());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.toggleTimer();
            } else if (e.code === 'KeyL') {
                this.recordLap();
            } else if (e.code === 'KeyR') {
                this.reset();
            }
        });
    }
    
    toggleTimer() {
        if (this.isRunning) {
            this.stop();
        } else {
            this.start();
        }
    }
    
    start() {
        this.startTime = Date.now() - this.elapsedTime;
        this.timerInterval = setInterval(() => this.updateTimer(), 10);
        this.isRunning = true;
        this.startBtn.textContent = 'Stop';
        this.startBtn.style.background = 'linear-gradient(45deg, #ff6b6b, #ff8e8e)';
        this.lapBtn.disabled = false;
    }
    
    stop() {
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.startBtn.textContent = 'Start';
        this.startBtn.style.background = 'linear-gradient(45deg, #6a5acd, #8a2be2)';
        this.lapBtn.disabled = true;
    }
    
    reset() {
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.elapsedTime = 0;
        this.lapCount = 0;
        this.startBtn.textContent = 'Start';
        this.startBtn.style.background = 'linear-gradient(45deg, #6a5acd, #8a2be2)';
        this.lapBtn.disabled = true;
        this.lapTimesContainer.innerHTML = '';
        this.updateDisplay();
    }
    
    updateTimer() {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
    }
    
    updateDisplay() {
        const formattedTime = this.formatTime(this.elapsedTime);
        this.mainTimeElement.textContent = formattedTime;
        this.currentTimeElement.textContent = formattedTime;
    }
    
    recordLap() {
        if (!this.isRunning) return;
        
        this.lapCount++;
        const lapTime = this.formatTime(this.elapsedTime);
        
        const lapElement = document.createElement('div');
        lapElement.className = 'lap-time';
        lapElement.innerHTML = `
            <strong>Lap ${this.lapCount}:</strong> ${lapTime}
        `;
        
        this.lapTimesContainer.insertBefore(lapElement, this.lapTimesContainer.firstChild);
        
        // Add a subtle animation
        lapElement.style.transform = 'scale(1.05)';
        setTimeout(() => {
            lapElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    formatTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const ms = Math.floor((milliseconds % 1000) / 10);
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
    }
}

// Initialize the stopwatch when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Stopwatch();
});

// Add some visual effects
document.addEventListener('DOMContentLoaded', () => {
    // Add floating particles effect
    createFloatingParticles();
});

function createFloatingParticles() {
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 4 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.top = '110vh';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '2';
            
            document.body.appendChild(particle);
            
            // Animate particle
            const duration = Math.random() * 10000 + 15000;
            const drift = Math.random() * 200 - 100;
            
            particle.animate([
                { transform: `translateY(0px) translateX(0px)`, opacity: 0 },
                { transform: `translateY(-110vh) translateX(${drift}px)`, opacity: 1 }
            ], {
                duration: duration,
                easing: 'linear'
            }).addEventListener('finish', () => {
                particle.remove();
            });
        }, i * 1000);
    }
    
    // Continuously create new particles
    setTimeout(createFloatingParticles, 5000);
}
