import { state, updateState } from './state.js';
import { randomInt } from './utils.js';

export class LootSystem {
    constructor() {
        this.lootTable = [
            { id: 'iron_ingot', name: 'Iron Ingot', icon: 'https://minecraft.wiki/images/Iron_Ingot.png', chance: 30 },
            { id: 'gold_ingot', name: 'Gold Ingot', icon: 'https://minecraft.wiki/images/Gold_Ingot.png', chance: 20 },
            { id: 'diamond', name: 'Diamond', icon: 'https://minecraft.wiki/images/Diamond.png', chance: 5 },
            { id: 'emerald', name: 'Emerald', icon: 'https://minecraft.wiki/images/Emerald.png', chance: 10 },
            { id: 'book', name: 'Book', icon: 'https://minecraft.wiki/images/Book.png', chance: 15 },
            { id: 'cookie', name: 'Cookie', icon: 'https://minecraft.wiki/images/Cookie.png', chance: 25 },
            { id: 'cake', name: 'Cake', icon: 'https://minecraft.wiki/images/Cake.png', chance: 5 },
            { id: 'tnt', name: 'TNT', icon: 'https://minecraft.wiki/images/TNT.png', chance: 5 }
        ];
    }

    checkLootDrop() {
        // 30% chance to get loot on a match
        if (randomInt(0, 100) < 30) {
            this.dropLoot();
        }
    }

    dropLoot() {
        const roll = randomInt(0, 100);
        let cumulative = 0;
        let item = this.lootTable[0];

        // Normalize chances to 100 for selection
        const totalChance = this.lootTable.reduce((sum, i) => sum + i.chance, 0);
        const normalizedRoll = randomInt(0, totalChance);

        for (const loot of this.lootTable) {
            cumulative += loot.chance;
            if (normalizedRoll < cumulative) {
                item = loot;
                break;
            }
        }

        this.addToInventory(item);
        this.showLootNotification(item);
    }

    addToInventory(item) {
        const currentInventory = state.inventory || [];
        const emptyIndex = currentInventory.findIndex(i => i === null);

        const newItem = { id: item.id, name: item.name, icon: item.icon };

        let newInventory = [...currentInventory];
        if (emptyIndex !== -1) {
            newInventory[emptyIndex] = newItem;
        } else {
            newInventory.push(newItem);
        }

        updateState('inventory', newInventory);
        document.dispatchEvent(new CustomEvent('inventoryUpdated'));
    }

    showLootNotification(item) {
        // Create a toast
        const toast = document.createElement('div');
        toast.className = 'achievement-toast'; // Reuse achievement style
        toast.innerHTML = `
            <img src="${item.icon}" style="width: 32px; height: 32px; margin-right: 10px;">
            <div>
                <div style="color: #ffff55;">Loot Found!</div>
                <div>${item.name}</div>
            </div>
        `;
        document.body.appendChild(toast);

        // Play sound
        const event = new CustomEvent('playSound', { detail: 'match' }); // Pop sound
        document.dispatchEvent(event);

        setTimeout(() => {
            toast.style.animation = 'slideOut 0.5s forwards';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
}
