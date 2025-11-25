export const Storage = {
    save(key, data) {
        try {
            localStorage.setItem(`minematch_${key}`, JSON.stringify(data));
        } catch (e) {
            console.error('Storage save failed', e);
        }
    },

    load(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(`minematch_${key}`);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Storage load failed', e);
            return defaultValue;
        }
    },

    clear() {
        localStorage.clear();
    }
};
