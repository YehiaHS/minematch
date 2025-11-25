export class AudioController {
    constructor() {
        this.sounds = {};
        this.music = null;
        this.enabled = true;

        // Preload common sounds (placeholders for now)
        this.loadSound('click', 'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/assets/sounds/ui/button/click.ogg');
        this.loadSound('swipe', 'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/assets/sounds/item/book/page_turn.ogg');
        this.loadSound('match', 'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/assets/sounds/random/levelup.ogg');
        this.loadSound('error', 'https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/assets/sounds/note/bass.ogg');

        document.addEventListener('playSound', (e) => this.play(e.detail));

        // Background Music (Placeholder URL)
        this.bgMusic = new Audio('https://www.minecraft.net/etc.clientlibs/minecraft/clientlibs/main/resources/assets/sounds/music/game/calm1.ogg');
        this.bgMusic.loop = true;
        this.bgMusic.volume = 0.5;
    }

    loadSound(name, url) {
        const audio = new Audio(url);
        this.sounds[name] = audio;
    }

    play(name) {
        if (!this.enabled || !this.sounds[name]) return;
        this.sounds[name].currentTime = 0;
        this.sounds[name].play().catch(e => console.log('Audio play failed:', e));
    }

    toggle(enabled) {
        this.enabled = enabled;
    }

    toggleMusic() {
        if (this.bgMusic.paused) {
            this.bgMusic.play().catch(e => console.log('Music play failed:', e));
            return true;
        } else {
            this.bgMusic.pause();
            return false;
        }
    }
}
