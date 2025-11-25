import { state, updateState } from '../state.js';
import { randomInt, sleep } from '../utils.js';

export class FishingGame {
    constructor() {
        this.active = false;
        this.state = 'idle'; // idle, waiting, bite, caught, missed
        this.biteTimer = null;
        this.biteTimeout = null;
    }

    init() {
        const gameDiv = document.getElementById('fishing-game');
        if (!gameDiv) return;

        gameDiv.innerHTML = `
            <div class="fishing-area" id="fishing-area">
                <div class="fishing-status" id="fishing-status">Click to Cast Rod</div>
                <div class="fishing-bobber" id="fishing-bobber"></div>
            </div>
            <div class="fishing-controls">
                <button id="btn-cast" class="btn-mc">Cast Rod 🎣</button>
            </div>
        `;

        this.statusEl = document.getElementById('fishing-status');
        this.bobberEl = document.getElementById('fishing-bobber');
        this.btnCast = document.getElementById('btn-cast');

        this.btnCast.addEventListener('click', () => this.handleCast());
        document.getElementById('fishing-area').addEventListener('click', () => this.handleCast());
    }

    handleCast() {
        if (this.state === 'idle' || this.state === 'caught' || this.state === 'missed') {
            this.cast();
        } else if (this.state === 'waiting') {
            this.reelTooEarly();
        } else if (this.state === 'bite') {
            this.reel();
        }
    }

    cast() {
        this.state = 'waiting';
        this.statusEl.textContent = "Waiting...";
        this.btnCast.textContent = "Reel In";
        this.bobberEl.classList.add('floating');
        this.bobberEl.classList.remove('bobbing');

        // Random wait time 2-5 seconds
        const waitTime = randomInt(2000, 5000);
        this.biteTimer = setTimeout(() => this.bite(), waitTime);

        // Play splash sound
        const event = new CustomEvent('playSound', { detail: 'swipe' }); // splash placeholder
        document.dispatchEvent(event);
    }

    bite() {
        if (this.state !== 'waiting') return;

        this.state = 'bite';
        this.statusEl.textContent = "BITE! CLICK NOW!";
        this.statusEl.style.color = 'red';
        this.bobberEl.classList.add('bobbing');

        // Play plop sound
        const event = new CustomEvent('playSound', { detail: 'click' });
        document.dispatchEvent(event);

        // 1 second window to catch
        this.biteTimeout = setTimeout(() => this.miss(), 1000);
    }

    reel() {
        clearTimeout(this.biteTimeout);
        this.state = 'caught';
        this.statusEl.textContent = "CAUGHT!";
        this.statusEl.style.color = 'var(--mc-green)';
        this.btnCast.textContent = "Cast Again";
        this.bobberEl.classList.remove('floating', 'bobbing');

        this.giveReward();
    }

    reelTooEarly() {
        clearTimeout(this.biteTimer);
        this.state = 'missed';
        this.statusEl.textContent = "Too Early!";
        this.statusEl.style.color = 'yellow';
        this.btnCast.textContent = "Cast Again";
        this.bobberEl.classList.remove('floating');
    }

    miss() {
        this.state = 'missed';
        this.statusEl.textContent = "It got away...";
        this.statusEl.style.color = 'gray';
        this.btnCast.textContent = "Cast Again";
        this.bobberEl.classList.remove('floating', 'bobbing');
    }

    giveReward() {
        const lootTable = [
            { name: 'Raw Cod', icon: '🐟', chance: 50, value: 1 },
            { name: 'Raw Salmon', icon: '🐠', chance: 30, value: 2 },
            { name: 'Pufferfish', icon: '🐡', chance: 10, value: 5 },
            { name: 'Tropical Fish', icon: '🐠', chance: 5, value: 10 },
            { name: 'Enchanted Book', icon: '📖', chance: 4, value: 20 },
            { name: 'Saddle', icon: '🐎', chance: 1, value: 50 }
        ];

        const roll = randomInt(0, 100);
        let cumulative = 0;
        let reward = lootTable[0];

        for (const item of lootTable) {
            cumulative += item.chance;
            if (roll < cumulative) {
                reward = item;
                break;
            }
        }

        this.statusEl.innerHTML = `Caught: ${reward.icon} ${reward.name}<br>+${reward.value} Emeralds`;

        // Add emeralds
        updateState('emeralds', (state.emeralds || 0) + reward.value);

        // Play levelup sound
        const event = new CustomEvent('playSound', { detail: 'match' });
        document.dispatchEvent(event);

        // Ideally add to inventory too
    }
}
