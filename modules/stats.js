import { state, updateState } from './state.js';

export class StatsController {
    constructor() {
        this.healthContainer = document.getElementById('health-bar');
        this.hungerContainer = document.getElementById('hunger-bar');
        this.xpBar = document.getElementById('xp-fill');
        this.xpLevel = document.getElementById('xp-level');

        // Initialize stats if not present
        if (!state.stats) {
            updateState('stats', {
                health: 20,
                hunger: 20,
                xp: 0,
                level: 0
            });
        }

        this.render();
    }

    render() {
        this.renderHearts();
        this.renderHunger();
        this.renderXP();
    }

    renderHearts() {
        if (!this.healthContainer) return;
        this.healthContainer.innerHTML = '';
        const hearts = state.stats.health / 2;
        for (let i = 0; i < 10; i++) {
            const heart = document.createElement('div');
            heart.className = 'icon-heart';
            if (i < hearts) {
                heart.classList.add('full');
            } else if (i === Math.floor(hearts) && state.stats.health % 2 !== 0) {
                heart.classList.add('half');
            } else {
                heart.classList.add('empty');
            }
            this.healthContainer.appendChild(heart);
        }
    }

    renderHunger() {
        if (!this.hungerContainer) return;
        this.hungerContainer.innerHTML = '';
        const food = state.stats.hunger / 2;
        for (let i = 0; i < 10; i++) {
            const hunger = document.createElement('div');
            hunger.className = 'icon-hunger';
            if (i < food) {
                hunger.classList.add('full');
            } else if (i === Math.floor(food) && state.stats.hunger % 2 !== 0) {
                hunger.classList.add('half');
            } else {
                hunger.classList.add('empty');
            }
            this.hungerContainer.appendChild(hunger);
        }
    }

    renderXP() {
        if (!this.xpBar || !this.xpLevel) return;
        const progress = (state.stats.xp % 100); // Simple level up logic
        this.xpBar.style.width = `${progress}%`;
        this.xpLevel.textContent = state.stats.level;
    }

    addXP(amount) {
        let { xp, level } = state.stats;
        xp += amount;
        if (xp >= 100) {
            xp -= 100;
            level++;
            // Play level up sound
            const event = new CustomEvent('playSound', { detail: 'match' }); // Reuse match sound for now
            document.dispatchEvent(event);
        }
        updateState('stats', { ...state.stats, xp, level });
        this.renderXP();
    }
}
