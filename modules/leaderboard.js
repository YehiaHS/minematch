import { state } from './state.js';
import { randomInt } from './utils.js';

export class LeaderboardController {
    constructor() {
        this.container = document.getElementById('leaderboard-list');
        this.tabs = document.querySelectorAll('.lb-tab');

        this.fakeData = {
            swipes: [
                { name: 'Notch', score: 999999 },
                { name: 'Jeb_', score: 500000 },
                { name: 'Dinnerbone', score: 123456 },
                { name: 'You', score: 0 }, // Will update
                { name: 'NoobMaster69', score: 69 }
            ],
            matches: [
                { name: 'Romeo', score: 1000 },
                { name: 'Juliet', score: 999 },
                { name: 'You', score: 0 }, // Will update
                { name: 'ForeverAlone', score: 0 }
            ],
            wealth: [
                { name: 'Scrooge', score: 1000000 },
                { name: 'Villager #1', score: 5000 },
                { name: 'You', score: 0 }, // Will update
                { name: 'DirtGuy', score: 1 }
            ]
        };

        this.setupListeners();
    }

    setupListeners() {
        // Tab switching for leaderboards (if I add sub-tabs)
        // For now, let's just render all or have a selector.
        // Let's assume the main profile tab handles showing the leaderboard container.
        // We can add a selector inside the leaderboard tab.

        const selector = document.getElementById('lb-selector');
        if (selector) {
            selector.addEventListener('change', (e) => this.render(e.target.value));
        }
    }

    updateUserScores() {
        // Update "You" entries with real state
        const userSwipes = (state.statistics && state.statistics.swipes) || 0;
        const userMatches = (state.matches && state.matches.length) || 0;
        const userWealth = state.emeralds || 0;

        this.fakeData.swipes.find(x => x.name === 'You').score = userSwipes;
        this.fakeData.matches.find(x => x.name === 'You').score = userMatches;
        this.fakeData.wealth.find(x => x.name === 'You').score = userWealth;

        // Sort
        this.fakeData.swipes.sort((a, b) => b.score - a.score);
        this.fakeData.matches.sort((a, b) => b.score - a.score);
        this.fakeData.wealth.sort((a, b) => b.score - a.score);
    }

    render(type = 'swipes') {
        this.updateUserScores();

        if (!this.container) {
            this.container = document.getElementById('leaderboard-list');
            if (!this.container) return;
        }

        this.container.innerHTML = '';

        const data = this.fakeData[type];

        data.forEach((entry, index) => {
            const row = document.createElement('div');
            row.className = 'lb-row';
            if (entry.name === 'You') row.classList.add('highlight');

            row.innerHTML = `
                <div class="lb-rank">#${index + 1}</div>
                <div class="lb-name">${entry.name}</div>
                <div class="lb-score">${entry.score.toLocaleString()}</div>
            `;
            this.container.appendChild(row);
        });
    }

    init() {
        // Call this when tab is opened
        this.render('swipes');
    }
}
