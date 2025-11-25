export class ChangelogController {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'changelog-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="changelog-modal">
                <div class="changelog-header">
                    <span>Patch Notes</span>
                    <button id="btn-changelog-close" class="btn-close">X</button>
                </div>
                <div class="changelog-content">
                    <div class="patch-entry">
                        <div class="patch-title">v1.5.0 - The Economy Update</div>
                        <ul>
                            <li>Added Shop! Buy items with Emeralds.</li>
                            <li>Added Mini-games: Creeper Sweeper & Fishing.</li>
                            <li>Added Raid Events.</li>
                            <li>Added Leaderboards.</li>
                        </ul>
                    </div>
                    <div class="patch-entry">
                        <div class="patch-title">v1.0.0 - Initial Release</div>
                        <ul>
                            <li>Basic swiping mechanics.</li>
                            <li>Profile creation.</li>
                            <li>Inventory system.</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.btnClose = this.overlay.querySelector('#btn-changelog-close');
        this.btnClose.addEventListener('click', () => this.close());
    }

    open() {
        this.overlay.style.display = 'flex';
    }

    close() {
        this.overlay.style.display = 'none';
    }
}
