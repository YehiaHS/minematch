import { state, updateState } from './state.js';
import { EconomyController } from './economy.js';

export class ShopController {
    constructor() {
        this.economy = new EconomyController(); // Re-use or pass in? Better to just use the instance or static methods if possible, but new instance is fine as it shares state.

        this.items = [
            { id: 'golden_apple', name: 'Super Like', cost: 5, icon: 'https://minecraft.wiki/images/Golden_Apple.png', description: 'Guaranteed Match!' },
            { id: 'potion_swiftness', name: 'Boost Potion', cost: 10, icon: 'https://minecraft.wiki/images/Potion_of_Swiftness.png', description: 'Show profile to more mobs.' },
            { id: 'clock', name: 'Rewind Clock', cost: 15, icon: 'https://minecraft.wiki/images/Clock.png', description: 'Undo last swipe.' },
            { id: 'diamond', name: 'Diamond', cost: 50, icon: 'https://minecraft.wiki/images/Diamond.png', description: 'Just a flex.' },
            { id: 'totem', name: 'Totem of Undying', cost: 100, icon: 'https://minecraft.wiki/images/Totem_of_Undying.png', description: 'Save your streak.' }
        ];

        this.overlay = document.createElement('div');
        this.overlay.className = 'shop-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="shop-modal">
                <div class="shop-header">
                    <span>Village Market</span>
                    <button id="btn-shop-close" class="btn-close">X</button>
                </div>
                <div class="shop-content" id="shop-items">
                    <!-- Items injected here -->
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.btnShop = document.getElementById('btn-shop');
        this.btnClose = this.overlay.querySelector('#btn-shop-close');

        this.renderItems();
        this.setupListeners();
    }

    setupListeners() {
        if (this.btnShop) {
            this.btnShop.addEventListener('click', () => this.open());
        }
        this.btnClose.addEventListener('click', () => this.close());
    }

    open() {
        this.overlay.style.display = 'flex';
    }

    close() {
        this.overlay.style.display = 'none';
    }

    renderItems() {
        const container = this.overlay.querySelector('#shop-items');
        container.innerHTML = '';

        this.items.forEach(item => {
            const el = document.createElement('div');
            el.className = 'shop-item';
            el.innerHTML = `
                <img src="${item.icon}" alt="${item.name}">
                <div class="shop-item-details">
                    <div class="shop-item-name">${item.name}</div>
                    <div class="shop-item-desc">${item.description}</div>
                </div>
                <button class="btn-buy" data-id="${item.id}" data-cost="${item.cost}">
                    ${item.cost} 💎
                </button>
            `;

            el.querySelector('.btn-buy').addEventListener('click', () => this.buyItem(item));
            container.appendChild(el);
        });
    }

    buyItem(item) {
        if (this.economy.purchase(item.cost)) {
            // Add to inventory
            const currentInventory = state.inventory || [];
            // Find first empty slot or append
            const emptyIndex = currentInventory.findIndex(i => i === null);

            const newItem = { id: item.id, name: item.name, icon: item.icon };

            let newInventory = [...currentInventory];
            if (emptyIndex !== -1) {
                newInventory[emptyIndex] = newItem;
            } else {
                newInventory.push(newItem);
            }

            updateState('inventory', newInventory);

            // Play sound
            const event = new CustomEvent('playSound', { detail: 'match' }); // 'levelup' or 'orb' would be better but using match for now
            document.dispatchEvent(event);

            alert(`Purchased ${item.name}!`);

            // Refresh inventory UI if open (dispatch event)
            document.dispatchEvent(new CustomEvent('inventoryUpdated'));
        } else {
            // Play error sound
            const event = new CustomEvent('playSound', { detail: 'error' });
            document.dispatchEvent(event);
            alert("Not enough Emeralds! Hrrrm.");
        }
    }
}
