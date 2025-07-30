
class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = { X: 0, O: 0 };
        this.winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.initializeGame();
        this.bindEvents();
        this.createFloatingParticles();
    }

    initializeGame() {
        this.gameBoard = document.getElementById('gameBoard');
        this.currentTurnElement = document.getElementById('current-turn');
        this.gameMessage = document.getElementById('gameMessage');
        this.restartBtn = document.getElementById('restartBtn');
        this.resetScoreBtn = document.getElementById('resetScoreBtn');
        this.scoreX = document.getElementById('score-x');
        this.scoreO = document.getElementById('score-o');
        
        this.updateDisplay();
    }

    bindEvents() {
        this.gameBoard.addEventListener('click', (e) => this.handleCellClick(e));
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.resetScoreBtn.addEventListener('click', () => this.resetScore());
        
        // Add keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);

        if (!cell.classList.contains('cell') || this.board[index] !== '' || !this.gameActive) {
            return;
        }

        this.makeMove(index, cell);
    }

    handleKeyPress(e) {
        if (e.key >= '1' && e.key <= '9') {
            const index = parseInt(e.key) - 1;
            const cell = this.gameBoard.children[index];
            
            if (this.board[index] === '' && this.gameActive) {
                this.makeMove(index, cell);
            }
        } else if (e.key === 'r' || e.key === 'R') {
            this.restartGame();
        }
    }

    makeMove(index, cell) {
        this.board[index] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        cell.classList.add(this.currentPlayer.toLowerCase());
        
        // Add impact effect
        this.addImpactEffect(cell);
        
        if (this.checkWinner()) {
            this.endGame(`Player ${this.currentPlayer} wins! 🎉`);
            this.scores[this.currentPlayer]++;
            this.updateScores();
            this.highlightWinningCells();
            this.celebrateWin();
        } else if (this.board.every(cell => cell !== '')) {
            this.endGame("It's a draw! 🤝");
            this.addDrawEffect();
        } else {
            this.switchPlayer();
            this.updateCurrentPlayerDisplay();
        }
    }

    addImpactEffect(cell) {
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = cell.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = rect.width / 2 - size / 2 + 'px';
        ripple.style.top = rect.height / 2 - size / 2 + 'px';
        
        cell.style.position = 'relative';
        cell.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    checkWinner() {
        return this.winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                this.winningPattern = pattern;
                return true;
            }
            return false;
        });
    }

    highlightWinningCells() {
        if (this.winningPattern) {
            this.winningPattern.forEach(index => {
                const cell = this.gameBoard.children[index];
                cell.classList.add('winning');
            });
        }
    }

    celebrateWin() {
        // Add confetti effect
        this.createConfetti();
        
        // Shake the game card
        const gameCard = document.querySelector('.game-card');
        gameCard.style.animation = 'celebrate 0.8s ease-in-out';
        
        setTimeout(() => {
            gameCard.style.animation = '';
        }, 800);
    }

    addDrawEffect() {
        const cells = this.gameBoard.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            setTimeout(() => {
                cell.style.animation = 'shake 0.6s ease-in-out';
            }, index * 100);
        });
    }

    createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
        const confettiContainer = document.createElement('div');
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(confettiContainer);
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                opacity: ${Math.random()};
            `;
            confettiContainer.appendChild(confetti);
        }
        
        setTimeout(() => {
            document.body.removeChild(confettiContainer);
        }, 5000);
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    updateCurrentPlayerDisplay() {
        this.currentTurnElement.textContent = `Player ${this.currentPlayer}'s Turn`;
        this.currentTurnElement.style.color = this.currentPlayer === 'X' ? '#ff6b6b' : '#4ecdc4';
        
        // Add pulse effect
        this.currentTurnElement.style.animation = 'none';
        setTimeout(() => {
            this.currentTurnElement.style.animation = 'titlePulse 1s ease-in-out';
        }, 10);
    }

    endGame(message) {
        this.gameActive = false;
        this.gameMessage.textContent = message;
        this.gameMessage.classList.add('show');
        
        if (message.includes('wins')) {
            this.gameMessage.classList.add('win');
        } else if (message.includes('draw')) {
            this.gameMessage.classList.add('draw');
        }
        
        this.currentTurnElement.textContent = 'Game Over';
        this.currentTurnElement.style.color = '#666';
    }

    updateScores() {
        this.scoreX.textContent = this.scores.X;
        this.scoreO.textContent = this.scores.O;
        
        // Add score update animation
        const scoreElement = this.currentPlayer === 'X' ? this.scoreX : this.scoreO;
        scoreElement.style.animation = 'popIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            scoreElement.style.animation = '';
        }, 600);
    }

    restartGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.winningPattern = null;
        
        // Clear board with animation
        const cells = this.gameBoard.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            setTimeout(() => {
                cell.textContent = '';
                cell.className = 'cell';
                cell.style.animation = 'popIn 0.3s ease-out';
            }, index * 50);
        });
        
        // Reset UI
        this.gameMessage.textContent = '';
        this.gameMessage.classList.remove('show', 'win', 'draw');
        this.updateCurrentPlayerDisplay();
        
        // Button feedback
        this.restartBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.restartBtn.style.transform = '';
        }, 150);
    }

    resetScore() {
        this.scores = { X: 0, O: 0 };
        this.updateScores();
        
        // Button feedback
        this.resetScoreBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.resetScoreBtn.style.transform = '';
        }, 150);
        
        // Show reset message
        const resetMessage = document.createElement('div');
        resetMessage.textContent = 'Scores Reset! 📊';
        resetMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 20px;
            border-radius: 10px;
            z-index: 1000;
            animation: fadeInOut 2s ease-in-out forwards;
        `;
        document.body.appendChild(resetMessage);
        
        setTimeout(() => {
            if (resetMessage.parentNode) {
                resetMessage.parentNode.removeChild(resetMessage);
            }
        }, 2000);
    }

    createFloatingParticles() {
        const particleContainer = document.querySelector('.particles');
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${2 + Math.random() * 4}px;
                height: ${2 + Math.random() * 4}px;
                background: rgba(255, 255, 255, ${0.1 + Math.random() * 0.3});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            particleContainer.appendChild(particle);
        }
    }

    updateDisplay() {
        this.updateCurrentPlayerDisplay();
        this.updateScores();
    }
}

// Add dynamic CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes fadeInOut {
        0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        50% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(style);

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});

// Add touch support for mobile
document.addEventListener('touchstart', function(e) {
    if (e.target.classList.contains('cell')) {
        e.target.style.transform = 'scale(0.95)';
    }
});

document.addEventListener('touchend', function(e) {
    if (e.target.classList.contains('cell')) {
        e.target.style.transform = '';
    }
});
