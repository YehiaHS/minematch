import { state, updateState } from './state.js';

export class InventoryController {
    constructor() {
        this.inventoryGrid = document.getElementById('inventory-grid');
        this.equipmentSlots = {
            head: document.getElementById('slot-head'),
            chest: document.getElementById('slot-chest'),
            legs: document.getElementById('slot-legs'),
            feet: document.getElementById('slot-feet'),
            mainhand: document.getElementById('slot-mainhand'),
            offhand: document.getElementById('slot-offhand')
        };

        // Initialize default items if empty
        if (!state.inventory || state.inventory.length === 0) {
            updateState('inventory', [
                { id: 'diamond_sword', name: 'Diamond Sword', icon: 'https://minecraft.wiki/images/Diamond_Sword.png' },
                { id: 'golden_apple', name: 'Golden Apple', icon: 'https://minecraft.wiki/images/Golden_Apple.png' },
                { id: 'ender_pearl', name: 'Ender Pearl', icon: 'https://minecraft.wiki/images/Ender_Pearl.png' },
                null, null, null, null, null, null // Empty slots
            ]);
        }

        this.renderInventory();
    }

    renderInventory() {
        if (!this.inventoryGrid) return;

        this.inventoryGrid.innerHTML = '';
        state.inventory.forEach((item, index) => {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';
            if (item) {
                const img = document.createElement('img');
                img.src = item.icon;
                img.title = item.name;
                slot.appendChild(img);

                // Click to equip logic (simplified)
                slot.addEventListener('click', () => {
                    console.log(`Clicked ${item.name}`);
                    // TODO: Implement equip logic
                });
            }
            this.inventoryGrid.appendChild(slot);
        });
    }
}
