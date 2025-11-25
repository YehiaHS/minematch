import { state, updateState } from './state.js';
import { randomInt, sleep } from './utils.js';

export class RaidController {
    constructor() {
        this.active = false;
        this.swipesNeeded = 10;
        this.swipesDone = 0;
        this.timeLeft = 30;
        this.timerInterval = null;

        this.overlay = document.createElement('div');
        this.overlay.className = 'raid-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="raid-bar-container">
                <div class="raid-title">RAID ACTIVE!</div>
                <div class="raid-progress-bar">
                    <div id="raid-progress" class="raid-progress-fill"></div>
                </div>
                <div class="raid-timer">Time Left: <span id="raid-time">30</span>s</div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        // Listen for swipes
        document.addEventListener('swipe', () => this.handleSwipe());

        // Randomly trigger raid check every minute
        setInterval(() => this.checkTrigger(), 60000);
    }

    checkTrigger() {
        if (this.active) return;
        // 10% chance every minute
        if (randomInt(0, 100) < 10) {
            this.startRaid();
        }
    }

    startRaid() {
        this.active = true;
        this.swipesNeeded = randomInt(5, 15);
        this.swipesDone = 0;
        this.timeLeft = 20; // 20 seconds

        this.overlay.style.display = 'flex';
        this.updateUI();

        // Raid horn sound
        const event = new CustomEvent('playSound', { detail: 'error' }); // Placeholder for horn
        document.dispatchEvent(event);

        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.updateUI();

            if (this.timeLeft <= 0) {
                this.endRaid(false);
            }
        }, 1000);

        alert("A RAID HAS STARTED! SWIPE FAST!");
    }

    handleSwipe() {
        if (!this.active) return;

        this.swipesDone++;
        this.updateUI();

        if (this.swipesDone >= this.swipesNeeded) {
            this.endRaid(true);
        }
    }

    updateUI() {
        const progress = (this.swipesDone / this.swipesNeeded) * 100;
        document.getElementById('raid-progress').style.width = `${progress}%`;
        document.getElementById('raid-time').textContent = this.timeLeft;

        // Pulse effect
        if (this.timeLeft <= 5) {
            document.querySelector('.raid-timer').style.color = 'red';
        } else {
            document.querySelector('.raid-timer').style.color = 'white';
        }
    }

    endRaid(won) {
        this.active = false;
        clearInterval(this.timerInterval);
        this.overlay.style.display = 'none';

        if (won) {
            // Victory
            const event = new CustomEvent('playSound', { detail: 'match' }); // Level up sound
            document.dispatchEvent(event);

            const reward = 20;
            updateState('emeralds', (state.emeralds || 0) + reward);
            alert(`RAID DEFEATED! Hero of the Village! +${reward} Emeralds`);
        } else {
            // Defeat
            const event = new CustomEvent('playSound', { detail: 'error' });
            document.dispatchEvent(event);
            alert("RAID FAILED! The village was pillaged.");
        }
    }
}
