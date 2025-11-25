import { state, updateState } from './state.js';

export class LanguageController {
    constructor() {
        this.languages = {
            'en_US': 'English (US)',
            'en_GB': 'English (UK)',
            'es_ES': 'Español',
            'fr_FR': 'Français',
            'ru_RU': 'Русский',
            'ja_JP': '日本語',
            'sga': 'Standard Galactic' // Enchanting Table
        };

        this.currentLang = state.settings?.language || 'en_US';

        // In a real app, we'd have a translation map. 
        // Here we'll just simulate the SGA font effect and maybe some simple replacements.

        this.applyLanguage();
    }

    setLanguage(langCode) {
        this.currentLang = langCode;
        const settings = state.settings || {};
        updateState('settings', { ...settings, language: langCode });
        this.applyLanguage();
    }

    applyLanguage() {
        if (this.currentLang === 'sga') {
            document.body.classList.add('lang-sga');
        } else {
            document.body.classList.remove('lang-sga');
        }

        // Here we would update text content based on language
        // For prototype, we just handle the font toggle.
    }
}
