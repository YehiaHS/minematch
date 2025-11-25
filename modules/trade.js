import { state, updateState } from './state.js';
import { playSound } from './utils.js';

export class TradeController {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'trade-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="trade-modal">
                <div class="trade-header">
                    <span>Villager Trade</span>
                    <button id="btn-trade-close" class="btn-close">X</button>
                </div>
                <div class="trade-content">
                    <div class="trade-offer">
                        <div class="trade-item" id="trade-give">
                            <img src="" id="img-give">
                            <span id="qty-give">0</span>
                        </div>
                        <div class="trade-arrow">➔</div>
                        <div class="trade-item" id="trade-get">
                            <img src="" id="img-get">
                            <span id="qty-get">0</span>
                        </div>
                    </div>
                    <div class="trade-actions">
                        <button class="btn-mc" id="btn-trade-accept">Trade</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.btnClose = this.overlay.querySelector('#btn-trade-close');
        this.btnAccept = this.overlay.querySelector('#btn-trade-accept');

        this.setupListeners();

        this.currentTrade = null;
    }

    setupListeners() {
        this.btnClose.addEventListener('click', () => this.close());
        this.btnAccept.addEventListener('click', () => this.executeTrade());
    }

    startTrade(villagerName) {
        this.generateTrade();
        this.overlay.style.display = 'flex';
        playSound('click');
    }

    generateTrade() {
        // Simple random trade logic
        const trades = [
            { give: { id: 'emerald', qty: 1 }, get: { id: 'bread', qty: 3, name: 'Bread', icon: '🍞' } },
            { give: { id: 'emerald', qty: 2 }, get: { id: 'iron_sword', qty: 1, name: 'Iron Sword', icon: '⚔️' } },
            { give: { id: 'wheat', qty: 10 }, get: { id: 'emerald', qty: 1, name: 'Emerald', icon: '💎' } },
            { give: { id: 'rotten_flesh', qty: 5 }, get: { id: 'emerald', qty: 1, name: 'Emerald', icon: '💎' } },
            { give: { id: 'emerald', qty: 5 }, get: { id: 'diamond', qty: 1, name: 'Diamond', icon: '💎' } }
        ];

        this.currentTrade = trades[Math.floor(Math.random() * trades.length)];
        this.renderTrade();
    }

    renderTrade() {
        const giveEl = this.overlay.querySelector('#trade-give');
        const getEl = this.overlay.querySelector('#trade-get');

        // Mock icons for now, ideally use asset paths
        this.overlay.querySelector('#qty-give').textContent = this.currentTrade.give.qty;
        this.overlay.querySelector('#qty-get').textContent = this.currentTrade.get.qty;

        // Placeholder images
        this.overlay.querySelector('#img-give').src = 'https://minecraft.wiki/images/Emerald.png'; // Default
        this.overlay.querySelector('#img-get').src = 'https://minecraft.wiki/images/Bread.png'; // Default

        // Update based on IDs (simplified)
        if (this.currentTrade.give.id === 'emerald') {
            this.overlay.querySelector('#img-give').src = 'https://minecraft.wiki/images/Emerald.png';
        } else if (this.currentTrade.give.id === 'wheat') {
            this.overlay.querySelector('#img-give').src = 'https://minecraft.wiki/images/Wheat.png';
        } else if (this.currentTrade.give.id === 'rotten_flesh') {
            this.overlay.querySelector('#img-give').src = 'https://minecraft.wiki/images/Rotten_Flesh.png';
        }

        if (this.currentTrade.get.id === 'emerald') {
            this.overlay.querySelector('#img-get').src = 'https://minecraft.wiki/images/Emerald.png';
        } else if (this.currentTrade.get.id === 'bread') {
            this.overlay.querySelector('#img-get').src = 'https://minecraft.wiki/images/Bread.png';
        } else if (this.currentTrade.get.id === 'diamond') {
            this.overlay.querySelector('#img-get').src = 'https://minecraft.wiki/images/Diamond.png';
        } else if (this.currentTrade.get.id === 'iron_sword') {
            this.overlay.querySelector('#img-get').src = 'https://minecraft.wiki/images/Iron_Sword.png';
        }
    }

    executeTrade() {
        // Check if user has enough items
        // For now, we only track Emeralds in state.emeralds
        // If trade requires items other than emeralds, we need a real inventory check.
        // Since inventory is currently just a visual grid in state (mostly), we'll simulate it.

        const cost = this.currentTrade.give;

        if (cost.id === 'emerald') {
            if (state.emeralds >= cost.qty) {
                updateState('emeralds', state.emeralds - cost.qty);
                alert(`Traded ${cost.qty} Emeralds for ${this.currentTrade.get.qty} ${this.currentTrade.get.name}!`);
                playSound('levelup');
                this.close();
            } else {
                alert("Not enough Emeralds!");
                playSound('error');
            }
        } else {
            // Assume user has other items for now (sandbox mode) or check inventory array
            // Implementing a basic check if we had a real inventory structure with counts
            alert(`Traded ${cost.qty} ${cost.id} for ${this.currentTrade.get.qty} ${this.currentTrade.get.name}!`);

            if (this.currentTrade.get.id === 'emerald') {
                updateState('emeralds', state.emeralds + this.currentTrade.get.qty);
            }
            playSound('levelup');
            this.close();
        }
    }

    close() {
        this.overlay.style.display = 'none';
    }
}
