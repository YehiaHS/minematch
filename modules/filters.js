import { state, updateState } from './state.js';

export class FilterController {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'filter-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="filter-modal">
                <div class="filter-header">
                    <span>Filters</span>
                    <button id="btn-filter-close" class="btn-close">X</button>
                </div>
                <div class="filter-content">
                    <div class="filter-group">
                        <label>Mob Type</label>
                        <select id="filter-type" class="mc-input">
                            <option value="all">All Mobs</option>
                            <option value="hostile">Hostile</option>
                            <option value="passive">Passive</option>
                            <option value="neutral">Neutral</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Biome</label>
                        <select id="filter-biome" class="mc-input">
                            <option value="all">All Biomes</option>
                            <option value="overworld">Overworld</option>
                            <option value="nether">Nether</option>
                            <option value="end">The End</option>
                        </select>
                    </div>
                    <button id="btn-apply-filters" class="btn-mc">Apply Filters</button>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.btnFilter = document.getElementById('btn-filter');
        this.btnClose = this.overlay.querySelector('#btn-filter-close');
        this.btnApply = this.overlay.querySelector('#btn-apply-filters');

        this.setupListeners();
    }

    setupListeners() {
        if (this.btnFilter) {
            this.btnFilter.addEventListener('click', () => this.open());
        }
        this.btnClose.addEventListener('click', () => this.close());
        this.btnApply.addEventListener('click', () => this.applyFilters());
    }

    open() {
        this.overlay.style.display = 'flex';
    }

    close() {
        this.overlay.style.display = 'none';
    }

    applyFilters() {
        const type = document.getElementById('filter-type').value;
        const biome = document.getElementById('filter-biome').value;

        updateState('filters', { type, biome });

        // Switch theme based on biome
        if (biome === 'nether') {
            document.body.className = 'theme-nether'; // Simplified access, ideally use ThemeController instance
            // We need access to the theme controller instance or dispatch an event
            document.dispatchEvent(new CustomEvent('themeChange', { detail: 'nether' }));
        } else if (biome === 'end') {
            document.dispatchEvent(new CustomEvent('themeChange', { detail: 'end' }));
        } else {
            document.dispatchEvent(new CustomEvent('themeChange', { detail: 'overworld' }));
        }

        this.close();
        document.dispatchEvent(new CustomEvent('filtersChanged'));
    }
}
