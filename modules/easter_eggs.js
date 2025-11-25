import { playSound } from './utils.js';
import { updateState, state } from './state.js';

export class EasterEggController {
    constructor() {
        this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        this.konamiIndex = 0;

        this.setupListeners();
    }

    setupListeners() {
        // Konami Code
        document.addEventListener('keydown', (e) => {
            if (e.key === this.konamiCode[this.konamiIndex]) {
                this.konamiIndex++;
                if (this.konamiIndex === this.konamiCode.length) {
                    this.activateKonami();
                    this.konamiIndex = 0;
                }
            } else {
                this.konamiIndex = 0;
            }
        });

        // Logo Click
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.addEventListener('click', () => this.activateLogoSecret());
        }
    }

    activateKonami() {
        playSound('levelup');
        alert("CHEAT CODE ACTIVATED: +999 Emeralds!");
        updateState('emeralds', (state.emeralds || 0) + 999);
        document.body.classList.add('rainbow-mode');
    }

    activateLogoSecret() {
        playSound('click');
        const logo = document.querySelector('.logo');
        logo.style.animation = 'spin 1s linear';
        setTimeout(() => {
            logo.style.animation = '';
        }, 1000);

        // 1 in 10 chance for a special message
        if (Math.random() < 0.1) {
            alert("Herobrine removed.");
        }
    }
}
