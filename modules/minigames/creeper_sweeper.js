import { state, updateState } from '../state.js';
import { randomInt, sleep } from '../utils.js';

export class CreeperSweeper {
    constructor() {
        this.container = document.getElementById('game-container');
        this.rows = 8;
        this.cols = 8;
        this.mines = 10;
        this.grid = [];
        this.revealed = [];
        this.flagged = [];
        this.gameOver = false;

        this.setupUI();
    }

    setupUI() {
        // Check if game container exists, if not, create it inside the games tab content
        // Ideally, the main script or profile controller handles the tab switching, and we just render into a known div.
        // Let's assume there's a div with id 'creeper-sweeper' inside the games tab.
    }

    init() {
        const gameDiv = document.getElementById('creeper-sweeper');
        if (!gameDiv) return;

        gameDiv.innerHTML = `
            <div class="cs-header">
                <div class="cs-stat">💣 <span id="cs-mines">${this.mines}</span></div>
                <button id="cs-reset" class="btn-small">😊</button>
                <div class="cs-stat">⏱ <span id="cs-time">000</span></div>
            </div>
            <div id="cs-grid" class="cs-grid"></div>
        `;

        document.getElementById('cs-reset').addEventListener('click', () => this.startGame());

        this.startGame();
    }

    startGame() {
        this.grid = [];
        this.revealed = [];
        this.flagged = [];
        this.gameOver = false;
        this.minesLeft = this.mines;

        // Initialize grid
        for (let r = 0; r < this.rows; r++) {
            this.grid[r] = [];
            this.revealed[r] = [];
            this.flagged[r] = [];
            for (let c = 0; c < this.cols; c++) {
                this.grid[r][c] = 0;
                this.revealed[r][c] = false;
                this.flagged[r][c] = false;
            }
        }

        // Place mines
        let placed = 0;
        while (placed < this.mines) {
            const r = randomInt(0, this.rows - 1);
            const c = randomInt(0, this.cols - 1);
            if (this.grid[r][c] !== 'M') {
                this.grid[r][c] = 'M';
                placed++;
            }
        }

        // Calculate numbers
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this.grid[r][c] === 'M') continue;
                let count = 0;
                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        const nr = r + dr;
                        const nc = c + dc;
                        if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols && this.grid[nr][nc] === 'M') {
                            count++;
                        }
                    }
                }
                this.grid[r][c] = count;
            }
        }

        this.renderGrid();
        document.getElementById('cs-mines').textContent = this.mines;
        document.getElementById('cs-reset').textContent = '😊';
    }

    renderGrid() {
        const gridEl = document.getElementById('cs-grid');
        gridEl.innerHTML = '';
        gridEl.style.gridTemplateColumns = `repeat(${this.cols}, 30px)`;

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'cs-cell';
                cell.dataset.r = r;
                cell.dataset.c = c;

                if (this.revealed[r][c]) {
                    cell.classList.add('revealed');
                    if (this.grid[r][c] === 'M') {
                        cell.classList.add('mine');
                        cell.textContent = '💣';
                    } else if (this.grid[r][c] > 0) {
                        cell.textContent = this.grid[r][c];
                        cell.classList.add(`n${this.grid[r][c]}`);
                    }
                } else if (this.flagged[r][c]) {
                    cell.classList.add('flagged');
                    cell.textContent = '🚩';
                }

                cell.addEventListener('click', (e) => this.handleClick(r, c));
                cell.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    this.handleRightClick(r, c);
                });

                gridEl.appendChild(cell);
            }
        }
    }

    handleClick(r, c) {
        if (this.gameOver || this.revealed[r][c] || this.flagged[r][c]) return;

        this.revealed[r][c] = true;

        if (this.grid[r][c] === 'M') {
            this.gameOver = true;
            this.revealAll();
            document.getElementById('cs-reset').textContent = '😵';
            // Explosion sound
            const event = new CustomEvent('playSound', { detail: 'error' });
            document.dispatchEvent(event);
        } else {
            if (this.grid[r][c] === 0) {
                this.revealNeighbors(r, c);
            }
            this.checkWin();
            // Click sound
            const event = new CustomEvent('playSound', { detail: 'click' });
            document.dispatchEvent(event);
        }

        this.renderGrid();
    }

    handleRightClick(r, c) {
        if (this.gameOver || this.revealed[r][c]) return;

        this.flagged[r][c] = !this.flagged[r][c];
        this.minesLeft += this.flagged[r][c] ? -1 : 1;
        document.getElementById('cs-mines').textContent = this.minesLeft;

        this.renderGrid();
    }

    revealNeighbors(r, c) {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols && !this.revealed[nr][nc]) {
                    this.revealed[nr][nc] = true;
                    if (this.grid[nr][nc] === 0) {
                        this.revealNeighbors(nr, nc);
                    }
                }
            }
        }
    }

    revealAll() {
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                this.revealed[r][c] = true;
            }
        }
    }

    checkWin() {
        let unrevealedSafe = 0;
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (!this.revealed[r][c] && this.grid[r][c] !== 'M') {
                    unrevealedSafe++;
                }
            }
        }

        if (unrevealedSafe === 0) {
            this.gameOver = true;
            document.getElementById('cs-reset').textContent = '😎';
            alert("You won! +5 Emeralds");
            updateState('emeralds', (state.emeralds || 0) + 5);
            // Level up sound
            const event = new CustomEvent('playSound', { detail: 'match' });
            document.dispatchEvent(event);
        }
    }
}
