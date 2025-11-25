import { sleep } from './utils.js';

export async function showSplashScreen() {
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('app');
    const loadingBar = document.querySelector('.loading-bar');

    // Animate loading bar
    loadingBar.style.width = '0%';
    await sleep(100);
    loadingBar.style.width = '30%';
    await sleep(500);
    loadingBar.style.width = '70%';
    await sleep(400);
    loadingBar.style.width = '100%';
    await sleep(300);

    // Fade out
    splash.style.opacity = '0';
    await sleep(500);
    splash.style.display = 'none';

    // Show app
    app.style.display = 'flex';
    app.style.opacity = '0';
    await sleep(50);
    app.style.opacity = '1';
}

// Failsafe: Force show app after 3 seconds if splash is still visible
setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('app');
    if (splash && splash.style.display !== 'none') {
        console.warn('Splash screen timeout - forcing app to show');
        splash.style.display = 'none';
        app.style.display = 'flex';
        app.style.opacity = '1';
    }
}, 3000);
