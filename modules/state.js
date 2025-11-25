import { Storage } from './storage.js';

const defaultState = {
    currentCardIndex: 0,
    characters: [], // Will be populated by script.js
    likedProfiles: [],
    nopeProfiles: [],
    matches: [],
    inventory: [],
    emeralds: 0,
    settings: {
        soundEnabled: true,
        musicEnabled: true,
        theme: 'overworld',
        particles: true,
        tilt: true,
        hardcore: false
    },
    userProfile: null,
    statistics: {
        swipes: 0,
        matches: 0,
        timeSpent: 0
    },
    tutorialSeen: false
};

// Load saved state
const savedState = Storage.load('state', {});
export const state = { ...defaultState, ...savedState };

// Ensure characters array is not overwritten by empty save if we want to reload it every time
// Actually, we want to persist progress, so if we have saved state, we use it.
// But `characters` might be static data we want to refresh? 
// For now, let's assume `script.js` populates `characters` if empty.

const listeners = [];

export function subscribe(listener) {
    listeners.push(listener);
}

export function setState(newState) {
    Object.assign(state, newState);
    saveState();
    notifyListeners();
}

export function updateState(key, value) {
    state[key] = value;
    saveState();
    notifyListeners();
}

function saveState() {
    // Don't save the huge characters array if it's static, but we modify it (rarity etc).
    // Let's save everything for now for simplicity.
    Storage.save('state', state);
}

function notifyListeners() {
    listeners.forEach(listener => listener(state));
}
