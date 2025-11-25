import { state } from './state.js';

export class CreditsController {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'credits-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="credits-content">
                <div class="credits-text">
                    <p class="credits-title">MINECRAFT TINDER</p>
                    <br><br>
                    <p>I see the player you mean.</p>
                    <p class="green">Yes. Take care. It has reached a higher level now. It can read our thoughts.</p>
                    <p>That doesn't matter. It thinks we are part of the game.</p>
                    <p class="green">I like this player. It played well. It did not give up.</p>
                    <p>It is reading our thoughts as though they were words on a screen.</p>
                    <p class="green">That is how it chooses to imagine many things, when it is deep in the dream of a game.</p>
                    <br><br>
                    <p>CREDITS</p>
                    <br>
                    <p>Created by</p>
                    <p class="yellow">Antigravity</p>
                    <br>
                    <p>Original Game by</p>
                    <p class="yellow">Mojang Studios</p>
                    <br>
                    <p>Music by</p>
                    <p class="yellow">C418</p>
                    <br>
                    <p>Inspiration</p>
                    <p class="yellow">Tinder</p>
                    <br><br>
                    <p>And You.</p>
                    <br><br><br><br>
                    <p>Click to wake up.</p>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.overlay.addEventListener('click', () => this.stop());
    }

    start() {
        this.overlay.style.display = 'flex';
        // Play end music if available, or just silence
        const event = new CustomEvent('playSound', { detail: 'match' }); // Placeholder
        document.dispatchEvent(event);
    }

    stop() {
        this.overlay.style.display = 'none';
    }
}
