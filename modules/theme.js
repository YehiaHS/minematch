import { state, updateState } from './state.js';

export class ThemeController {
    constructor() {
        this.body = document.body;
        this.toggleBtn = document.getElementById('btn-theme');

        // Initialize based on state or system preference
        if (state.settings.theme === 'nether') {
            this.setTheme('nether');
        } else if (state.settings.theme === 'end') {
            this.setTheme('end');
        } else {
            // Default to overworld, check for night mode
            // For now just simple day/night toggle
        }

        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggleDayNight());
        }

        document.addEventListener('themeChange', (e) => this.setTheme(e.detail));
    }

    toggleDayNight() {
        this.body.classList.toggle('night-mode');
        const isNight = this.body.classList.contains('night-mode');
        updateState('isNight', isNight);

        // Update button icon/text
        if (this.toggleBtn) {
            this.toggleBtn.textContent = isNight ? '☾' : '☀';
        }
    }

    setTheme(themeName) {
        this.body.className = ''; // Reset
        this.body.classList.add(`theme-${themeName}`);
        updateState('theme', themeName);
    }
}
