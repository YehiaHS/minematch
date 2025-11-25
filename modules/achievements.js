import { state, updateState } from './state.js';

export class AchievementsController {
    constructor() {
        this.container = document.getElementById('achievements-list');

        if (!state.achievements) {
            updateState('achievements', [
                { id: 'getting_wood', name: 'Getting Wood', description: 'Swipe right for the first time', icon: 'https://minecraft.wiki/images/Oak_Log.png', unlocked: false },
                { id: 'stone_age', name: 'Stone Age', description: 'Get a match', icon: 'https://minecraft.wiki/images/Cobblestone.png', unlocked: false },
                { id: 'acquire_hardware', name: 'Acquire Hardware', description: 'Open settings', icon: 'https://minecraft.wiki/images/Iron_Ingot.png', unlocked: false },
                { id: 'diamonds', name: 'Diamonds!', description: 'Get a Super Like', icon: 'https://minecraft.wiki/images/Diamond.png', unlocked: false },
                { id: 'enchanter', name: 'Enchanter', description: 'Reach level 5', icon: 'https://minecraft.wiki/images/Enchanting_Table.png', unlocked: false }
            ]);
        }

        this.render();
    }

    unlock(id) {
        const achievements = [...state.achievements];
        const index = achievements.findIndex(a => a.id === id);
        if (index !== -1 && !achievements[index].unlocked) {
            achievements[index].unlocked = true;
            updateState('achievements', achievements);
            this.showToast(achievements[index]);
            this.render();
        }
    }

    showToast(achievement) {
        const toast = document.createElement('div');
        toast.className = 'achievement-toast';
        toast.innerHTML = `
            <div class="toast-icon"><img src="${achievement.icon}"></div>
            <div class="toast-content">
                <div class="toast-title">Advancement Made!</div>
                <div class="toast-name">${achievement.name}</div>
            </div>
        `;
        document.body.appendChild(toast);

        // Play sound
        const event = new CustomEvent('playSound', { detail: 'match' }); // Use match sound for now
        document.dispatchEvent(event);

        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }

    render() {
        if (!this.container) return;
        this.container.innerHTML = '';

        state.achievements.forEach(ach => {
            const el = document.createElement('div');
            el.className = `achievement-item ${ach.unlocked ? 'unlocked' : 'locked'}`;
            el.innerHTML = `
                <img src="${ach.icon}" class="achievement-icon">
                <div class="achievement-info">
                    <div class="achievement-name">${ach.name}</div>
                    <div class="achievement-desc">${ach.description}</div>
                </div>
            `;
            this.container.appendChild(el);
        });
    }
}
