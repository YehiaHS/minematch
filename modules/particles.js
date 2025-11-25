import { randomInt } from './utils.js';
import { state } from './state.js';

export class ParticleSystem {
    constructor() {
        this.container = document.body;
    }

    createParticle(x, y, type) {
        const particle = document.createElement('div');
        particle.className = `particle particle-${type}`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        // Randomize movement
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 2;
        const tx = Math.cos(angle) * 100;
        const ty = Math.sin(angle) * 100;

        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        this.container.appendChild(particle);

        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }

    emit(x, y, type, count = 10) {
        // Check settings
        const settings = state.settings;
        if (settings && settings.particles === false) return;

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                this.createParticle(x, y, type);
            }, i * 50);
        }
    }
}
