export function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function playSound(soundName) {
    // Placeholder for audio integration
    const event = new CustomEvent('playSound', { detail: soundName });
    document.dispatchEvent(event);
}

export function getAssetPath(filename) {
    // Helper to resolve asset paths
    return `assets/${filename}`;
}

export class SeededRandom {
    constructor(seed) {
        this.seed = this.hashString(seed.toString());
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash = hash & hash;
        }
        return hash;
    }

    next() {
        const x = Math.sin(this.seed++) * 10000;
        return x - Math.floor(x);
    }

    // Fisher-Yates Shuffle
    shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(this.next() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
}
