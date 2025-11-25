import { state } from './state.js';

export class StatisticsController {
    constructor() {
        this.container = document.getElementById('stats-list');
        this.render();
    }

    render() {
        if (!this.container) return;

        // Mock stats for now, or pull from state if we tracked them
        const stats = [
            { label: 'Times Swiped', value: state.stats.swipes || 0 },
            { label: 'Matches Found', value: state.stats.matches || 0 },
            { label: 'Distance Walked', value: (state.stats.swipes || 0) * 0.5 + 'm' },
            { label: 'Mobs Encountered', value: state.stats.swipes || 0 },
            { label: 'Time Played', value: '0.5d' }
        ];

        this.container.innerHTML = '';
        stats.forEach(stat => {
            const el = document.createElement('div');
            el.className = 'stat-item';
            el.innerHTML = `
                <span class="stat-label">${stat.label}</span>
                <span class="stat-value">${stat.value}</span>
            `;
            this.container.appendChild(el);
        });
    }

    update() {
        this.render();
    }
}
