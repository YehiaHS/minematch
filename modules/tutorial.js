import { state } from './state.js';

export class TutorialController {
    constructor() {
        this.steps = [
            {
                text: "Hrrrm. Welcome to the Village! I am your guide.",
                target: null
            },
            {
                text: "Swipe RIGHT (or press D) to like a profile. Maybe you find love?",
                target: null
            },
            {
                text: "Swipe LEFT (or press A) to reject. Hrrrm.",
                target: null
            },
            {
                text: "Check your Inventory and Stats here.",
                target: '#btn-profile'
            },
            {
                text: "Buy items in the Shop with Emeralds!",
                target: '#btn-shop'
            },
            {
                text: "Good luck! Don't dig straight down.",
                target: null
            }
        ];

        this.currentStep = 0;

        this.overlay = document.createElement('div');
        this.overlay.className = 'tutorial-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="tutorial-box">
                <img src="https://mc-heads.net/avatar/MHF_Villager" class="tutorial-villager">
                <div class="tutorial-content">
                    <div class="tutorial-text" id="tutorial-text"></div>
                    <button class="btn-mc" id="btn-next-step">Next ></button>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.textEl = this.overlay.querySelector('#tutorial-text');
        this.btnNext = this.overlay.querySelector('#btn-next-step');

        this.btnNext.addEventListener('click', () => this.nextStep());
    }

    start() {
        if (localStorage.getItem('tutorialSeen')) return;

        this.currentStep = 0;
        this.overlay.style.display = 'flex';
        this.showStep();
    }

    showStep() {
        const step = this.steps[this.currentStep];
        this.textEl.textContent = step.text;

        // Highlight target if any
        document.querySelectorAll('.highlight-tutorial').forEach(el => el.classList.remove('highlight-tutorial'));

        if (step.target) {
            const targetEl = document.querySelector(step.target);
            if (targetEl) {
                targetEl.classList.add('highlight-tutorial');
            }
        }

        // Play villager sound
        const event = new CustomEvent('playSound', { detail: 'match' }); // Placeholder
        document.dispatchEvent(event);
    }

    nextStep() {
        this.currentStep++;
        if (this.currentStep >= this.steps.length) {
            this.end();
        } else {
            this.showStep();
        }
    }

    end() {
        this.overlay.style.display = 'none';
        document.querySelectorAll('.highlight-tutorial').forEach(el => el.classList.remove('highlight-tutorial'));
        localStorage.setItem('tutorialSeen', 'true');
    }
}
