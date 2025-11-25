import { state, updateState } from './state.js';
import { LanguageController } from './language.js';
import { ChangelogController } from './changelog.js';

export class SettingsController {
    constructor() {
        this.language = new LanguageController();
        this.changelog = new ChangelogController();

        this.overlay = document.createElement('div');
        this.overlay.className = 'settings-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="settings-modal">
                <div class="settings-header">
                    <span>Options</span>
                    <button id="btn-settings-close" class="btn-close">X</button>
                </div>
                <div class="settings-content">
                    <div class="settings-section">
                        <div class="settings-label">Video Settings...</div>
                        <div class="settings-row">
                            <span>Particles</span>
                            <button class="btn-mc btn-toggle" id="toggle-particles">ON</button>
                        </div>
                        <div class="settings-row">
                            <span>3D Tilt</span>
                            <button class="btn-mc btn-toggle" id="toggle-tilt">ON</button>
                        </div>
                        <div class="settings-row">
                            <span>3D Tilt</span>
                            <button class="btn-mc btn-toggle" id="toggle-tilt">ON</button>
                        </div>
                        <div class="settings-row">
                            <span>High Contrast</span>
                            <button class="btn-mc btn-toggle" id="toggle-contrast">OFF</button>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <div class="settings-label">Resource Pack (Theme)...</div>
                        <select id="theme-selector" class="mc-input" style="width: 100%; margin-bottom: 5px;">
                            <option value="overworld">Default (Overworld)</option>
                            <option value="nether">Nether (Dark/Red)</option>
                            <option value="end">The End (Dark/Purple)</option>
                        </select>
                    </div>
                    
                    <div class="settings-section">
                        <div class="settings-label">Music & Sounds...</div>
                        <div class="settings-row">
                            <span>Music</span>
                            <button class="btn-mc btn-toggle" id="toggle-music">ON</button>
                        </div>
                        <div class="settings-row">
                            <span>Sound</span>
                            <button class="btn-mc btn-toggle" id="toggle-sound">ON</button>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <div class="settings-label">Language...</div>
                        <select id="lang-selector" class="mc-input" style="width: 100%; margin-bottom: 5px;">
                            <option value="en_US">English (US)</option>
                            <option value="en_GB">English (UK)</option>
                            <option value="es_ES">Español</option>
                            <option value="fr_FR">Français</option>
                            <option value="ru_RU">Русский</option>
                            <option value="ja_JP">日本語</option>
                            <option value="sga">Standard Galactic</option>
                        </select>
                    </div>

                    <div class="settings-section">
                        <div class="settings-label">Gameplay...</div>
                        <div class="settings-row">
                            <span>Hardcore Mode</span>
                            <button class="btn-mc btn-toggle" id="toggle-hardcore">OFF</button>
                        </div>
                        <div class="settings-desc">Delete profile on rejection.</div>
                    </div>
                    
                    <div class="settings-section">
                        <div class="settings-label">World Options...</div>
                        <div class="settings-row">
                            <span>Seed</span>
                            <input type="text" id="input-seed" class="mc-input" style="width: 100px;" placeholder="Random">
                        </div>
                        <button class="btn-mc" id="btn-apply-seed" style="width: 100%; margin-top: 5px;">Apply Seed & Reset</button>
                    </div>
                    
                    <div class="settings-section">
                        <button class="btn-mc" style="width: 100%; margin-top: 10px;" id="btn-credits">Credits</button>
                        <button class="btn-mc" style="width: 100%; margin-top: 5px;" id="btn-changelog">Patch Notes</button>
                        <button class="btn-mc" style="width: 100%; margin-top: 5px;" id="btn-quit">Quit Game</button>
                        <button class="btn-mc" style="width: 100%; margin-top: 5px; color: red;" id="btn-reset-data">Reset Data</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.btnSettings = document.getElementById('btn-settings'); // Need to add this to HTML
        this.btnClose = this.overlay.querySelector('#btn-settings-close');

        this.setupListeners();
        this.loadSettings();
    }

    setupListeners() {
        if (this.btnSettings) {
            this.btnSettings.addEventListener('click', () => this.open());
        }
        this.btnClose.addEventListener('click', () => this.close());

        this.overlay.querySelectorAll('.btn-toggle').forEach(btn => {
            btn.addEventListener('click', (e) => this.toggleSetting(e.target));
        });

        const langSelector = this.overlay.querySelector('#lang-selector');
        if (langSelector) {
            langSelector.addEventListener('change', (e) => {
                this.language.setLanguage(e.target.value);
            });
        }

        const themeSelector = this.overlay.querySelector('#theme-selector');
        if (themeSelector) {
            themeSelector.addEventListener('change', (e) => {
                this.setTheme(e.target.value);
            });
        }

        this.overlay.querySelector('#btn-reset-data').addEventListener('click', () => {
            if (confirm("Are you sure? This will wipe all progress.")) {
                localStorage.clear();
                location.reload();
            }
        });

        this.overlay.querySelector('#btn-credits').addEventListener('click', () => {
            alert("Minecraft Tinder\nCreated by Antigravity\n\nMusic by C418 (Simulated)\nTextures by Mojang");
        });

        this.overlay.querySelector('#btn-apply-seed').addEventListener('click', () => {
            const seedInput = this.overlay.querySelector('#input-seed');
            const seed = seedInput.value || Math.random().toString(36).substring(7);

            const currentSettings = state.settings || {};
            updateState('settings', { ...currentSettings, seed: seed });

            alert(`World Seed set to: ${seed}\nReloading world...`);
            location.reload();
        });
    }

    toggleSetting(btn) {
        const isOntoOff = btn.textContent === 'ON';
        btn.textContent = isOntoOff ? 'OFF' : 'ON';
        btn.style.color = isOntoOff ? 'red' : 'var(--mc-green)';

        const id = btn.id;
        const settingKey = id.replace('toggle-', '');

        // Update state
        const currentSettings = state.settings || {};
        updateState('settings', { ...currentSettings, [settingKey]: !isOntoOff });

        // Dispatch event for other modules to react
        document.dispatchEvent(new CustomEvent('settingChanged', { detail: { key: settingKey, value: !isOntoOff } }));

        if (settingKey === 'contrast') {
            if (!isOntoOff) {
                document.body.classList.add('high-contrast');
            } else {
                document.body.classList.remove('high-contrast');
            }
        }
    }

    loadSettings() {
        const settings = state.settings || {
            particles: true,
            tilt: true,
            music: true,
            sound: true,
            hardcore: false,
            language: 'en_US'
        };

        this.setBtnState('toggle-particles', settings.particles);
        this.setBtnState('toggle-tilt', settings.tilt);
        this.setBtnState('toggle-music', settings.music);
        this.setBtnState('toggle-sound', settings.sound);
        this.setBtnState('toggle-hardcore', settings.hardcore);
        this.setBtnState('toggle-contrast', settings.contrast);

        if (settings.contrast) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }

        const langSelector = this.overlay.querySelector('#lang-selector');
        if (langSelector) {
            langSelector.value = settings.language || 'en_US';
        }

        const themeSelector = this.overlay.querySelector('#theme-selector');
        if (themeSelector) {
            themeSelector.value = settings.theme || 'overworld';
        }

        // Apply initial theme
        this.setTheme(settings.theme || 'overworld');

        const seedInput = this.overlay.querySelector('#input-seed');
        if (seedInput) {
            seedInput.value = settings.seed || '';
        }
    }

    setBtnState(id, isOn) {
        const btn = this.overlay.querySelector(`#${id}`);
        if (btn) {
            btn.textContent = isOn ? 'ON' : 'OFF';
            btn.style.color = isOn ? 'var(--mc-green)' : 'red';
        }
    }

    setTheme(theme) {
        const currentSettings = state.settings || {};
        updateState('settings', { ...currentSettings, theme: theme });

        document.body.classList.remove('theme-overworld', 'theme-nether', 'theme-end');
        document.body.classList.add(`theme-${theme}`);
    }

    open() {
        this.overlay.style.display = 'flex';
    }

    close() {
        this.overlay.style.display = 'none';
    }
}
