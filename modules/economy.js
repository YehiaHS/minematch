import { state, updateState } from './state.js';
import { randomInt } from './utils.js';

export class EconomyController {
    constructor() {
        this.checkDailyLogin();
        this.renderEmeralds();

        // Listen for emerald updates
        // In a real app, we'd subscribe to state changes. 
        // For now, we'll just manually call render or set up an interval/event.
        setInterval(() => this.renderEmeralds(), 1000);
    }

    checkDailyLogin() {
        const lastLogin = localStorage.getItem('lastLogin');
        const today = new Date().toDateString();

        if (lastLogin !== today) {
            this.giveDailyBonus();
            localStorage.setItem('lastLogin', today);
        }
    }

    giveDailyBonus() {
        const bonus = 10;
        const currentEmeralds = state.emeralds || 0;
        updateState('emeralds', currentEmeralds + bonus);

        alert(`Daily Login Bonus! You received ${bonus} Emeralds! 💎`);
        // Ideally use a custom toast/modal instead of alert
    }

    renderEmeralds() {
        // We need a place to show emeralds. Let's add it to the header or profile.
        // For now, let's assume there's an element with id 'emerald-count'
        const el = document.getElementById('emerald-count');
        if (el) {
            el.textContent = state.emeralds || 0;
        }
    }

    purchase(cost) {
        const current = state.emeralds || 0;
        if (current >= cost) {
            updateState('emeralds', current - cost);
            return true;
        }
        return false;
    }
}
