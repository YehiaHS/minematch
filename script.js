import { characters } from './characters.js';
import { state, setState, updateState } from './modules/state.js';
import { AudioController } from './modules/audio.js';
import { ThemeController } from './modules/theme.js';
import { ParticleSystem } from './modules/particles.js';
import { ProfileController } from './modules/profile.js';
import { InventoryController } from './modules/inventory.js';
import { StatsController } from './modules/stats.js';
import { AchievementsController } from './modules/achievements.js';
import { StatisticsController } from './modules/statistics.js';
import { DebugController } from './modules/debug.js';
import { FilterController } from './modules/filters.js';
import { ChatController } from './modules/chat.js';
import { EconomyController } from './modules/economy.js';
import { ShopController } from './modules/shop.js';
import { CreeperSweeper } from './modules/minigames/creeper_sweeper.js';
import { FishingGame } from './modules/minigames/fishing.js';
import { LootSystem } from './modules/loot.js';
import { RaidController } from './modules/raid.js';
import { LeaderboardController } from './modules/leaderboard.js';
import { SettingsController } from './modules/settings.js';
import { TradeController } from './modules/trade.js';
import { RealmsController } from './modules/realms.js';
import { EasterEggController } from './modules/easter_eggs.js';
import { CreditsController } from './modules/credits.js';
import { TutorialController } from './modules/tutorial.js';
import { showSplashScreen } from './modules/splash.js';
import { randomInt } from './modules/utils.js';

const container = document.getElementById('card-container');
const overlay = document.getElementById('overlay');
const audio = new AudioController();
const theme = new ThemeController();
const particles = new ParticleSystem();
const profile = new ProfileController();
const inventory = new InventoryController();
const stats = new StatsController();
const achievements = new AchievementsController();
const statistics = new StatisticsController();
const debug = new DebugController();
const filters = new FilterController();
const chat = new ChatController();
const economy = new EconomyController();
// Initialize Controllers
const audioController = new AudioController();
const shopController = new ShopController();
const settingsController = new SettingsController();
const tradeController = new TradeController();
const realmsController = new RealmsController();
const easterEggController = new EasterEggController();
const creeperSweeper = new CreeperSweeper();
const fishingGame = new FishingGame();
const lootSystem = new LootSystem();
const raid = new RaidController();
const leaderboard = new LeaderboardController();
const settings = new SettingsController();
const credits = new CreditsController();
const tutorial = new TutorialController();

// Hook up credits button from settings
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'btn-credits') {
        credits.start();
    }
    if (e.target && e.target.id === 'btn-quit') {
        window.close(); // Won't work in most browsers, but simulates it
        alert("Thanks for playing!");
    }
});

// Hook up tab click to refresh leaderboard
document.querySelector('button[data-tab="tab-leaderboard"]').addEventListener('click', () => {
    leaderboard.init();
});

// Hook up start button for Creeper Sweeper & Fishing
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'btn-start-cs') {
        creeperSweeper.init();
    }
    if (e.target && e.target.id === 'btn-start-fishing') {
        fishingGame.init();
    }
});

// Initialize State
setState({
    characters: characters,
    currentCardIndex: 0,
    filters: { type: 'all', biome: 'all' }
});

// Parallax Background Controller
function initParallax() {
    const parallaxBg = document.getElementById('parallax-bg');
    if (!parallaxBg) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    // Mouse move handler
    document.addEventListener('mousemove', (e) => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // Calculate offset from center (-1 to 1)
        targetX = (e.clientX - centerX) / centerX;
        targetY = (e.clientY - centerY) / centerY;
    });

    // Smooth animation loop
    function animate() {
        // Lerp for smooth movement
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        // Apply different parallax intensities to each layer
        const layer1X = currentX * 15;
        const layer1Y = currentY * 15;
        const layer2X = currentX * 25;
        const layer2Y = currentY * 25;
        const layer3X = currentX * 10;
        const layer3Y = currentY * 10;

        // Use CSS custom properties for smooth transforms
        parallaxBg.style.setProperty('--parallax-x-1', `${layer1X}px`);
        parallaxBg.style.setProperty('--parallax-y-1', `${layer1Y}px`);
        parallaxBg.style.setProperty('--parallax-x-2', `${layer2X}px`);
        parallaxBg.style.setProperty('--parallax-y-2', `${layer2Y}px`);
        parallaxBg.style.setProperty('--parallax-x-3', `${layer3X}px`);
        parallaxBg.style.setProperty('--parallax-y-3', `${layer3Y}px`);

        requestAnimationFrame(animate);
    }

    animate();
}

async function init() {
    initParallax();
    await showSplashScreen();
    renderCards();
    setupEventListeners();
}

function renderCards() {
    container.innerHTML = '';
    const { characters, currentCardIndex, filters } = state;

    // Filter characters
    // Note: In a real app, we'd filter the whole list and map indices. 
    // For this prototype, we'll just filter the current view or assume the list is pre-filtered.
    // To keep it simple with the current index logic, we won't actually hide cards based on filter yet
    // unless we refactor the index system.
    // Let's just filter for future cards or reset index.

    // Simplified: Just render as is for now, but in a real app we'd filter `characters` before rendering
    // and manage a separate `filteredCharacters` array.

    // Render top 2 cards for stacking effect
    for (let i = Math.min(characters.length - 1, currentCardIndex + 1); i >= currentCardIndex; i--) {
        if (i >= characters.length) continue;
        const char = characters[i];
        const card = document.createElement('div');
        card.className = `card ${char.rarity || 'common'}`;
        card.style.zIndex = characters.length - i;

        if (i > currentCardIndex) {
            card.style.transform = 'scale(0.95) translateY(10px)';
            card.style.opacity = '0.8';
        } else {
            // Top card
            initDrag(card);
        }

        // Boss Logic
        const bossBar = document.getElementById('boss-bar-container');
        const bossName = document.getElementById('boss-name');
        const bossFill = document.getElementById('boss-bar-fill');

        // Only show boss bar for the top card (index === currentCardIndex)
        if (i === currentCardIndex) {
            if (char.rarity === 'legendary' && (char.name === 'Ender Dragon' || char.name === 'Wither' || char.name === 'Warden')) {
                bossBar.style.display = 'flex';
                bossName.textContent = char.name;

                if (char.name === 'Wither') {
                    bossFill.className = 'boss-bar-fill wither';
                    card.classList.add('boss-wither');
                } else {
                    bossFill.className = 'boss-bar-fill';
                    card.classList.add('boss-card');
                }
            } else {
                bossBar.style.display = 'none';
            }
        }
        if (char.biome) {
            card.classList.add(`biome-${char.biome}`);
        }

        // Shiny Chance (1% chance)
        if (Math.random() < 0.01) {
            card.classList.add('shiny');
            // Add 'Shiny' prefix to name in UI only
            setTimeout(() => {
                const nameEl = card.querySelector('.card-name');
                if (nameEl) nameEl.textContent = `Shiny ${char.name}`;
            }, 0);
        }

        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}">
            <div class="card-info">
                <div class="card-name">${char.name}, ${char.age}</div>
                <div class="card-bio">${char.bio}</div>
                ${char.name === 'Villager' || char.name === 'Wandering Trader' ? '<button class="btn-mc btn-trade" style="margin-top:5px; font-size:10px; padding:5px;">Trade</button>' : ''}
                <div class="card-actions-small">
                    <button class="btn-text" onclick="document.dispatchEvent(new CustomEvent('reportUser'))">Report</button>
                    <button class="btn-text" onclick="document.dispatchEvent(new CustomEvent('blockUser'))">Block</button>
                </div>
            </div>
        `;

        // Add Trade Listener
        const tradeBtn = card.querySelector('.btn-trade');
        if (tradeBtn) {
            tradeBtn.addEventListener('touchstart', (e) => {
                e.stopPropagation(); // Prevent drag
                tradeController.startTrade(char.name);
            });
            tradeBtn.addEventListener('mousedown', (e) => {
                e.stopPropagation(); // Prevent drag
                tradeController.startTrade(char.name);
            });
        }
        container.appendChild(card);
    }

    if (currentCardIndex >= characters.length) {
        container.innerHTML = '<div class="card" style="justify-content:center; text-align:center;">No more mobs nearby...</div>';
    }
}

function swipeLeft() {
    if (state.currentCardIndex >= state.characters.length) return;
    const card = container.lastElementChild;

    audio.play('swipe');

    card.style.transform = 'translateX(-200%) rotate(-20deg)';
    card.style.opacity = '0';
    setTimeout(() => {
        container.removeChild(card);
        state.currentCardIndex++;
        renderCards();
    }, 300);

    document.dispatchEvent(new CustomEvent('swipe'));
}

function swipeRight() {
    if (state.currentCardIndex >= state.characters.length) return;

    const card = container.lastChild;
    card.style.transition = 'transform 0.5s ease';
    card.style.transform = 'translateX(1000px) rotate(30deg)';

    audio.play('swipe');

    // Add to liked
    const char = state.characters[state.currentCardIndex];

    // Check match
    if (Math.random() > 0.5) { // 50% chance for demo
        // Add to matches with full character data
        const currentMatches = state.matches || [];

        // Check if already matched (avoid duplicates)
        if (!currentMatches.find(m => m.name === char.name)) {
            const matchData = {
                name: char.name,
                image: char.image,
                bio: char.bio,
                type: char.type,
                age: char.age
            };

            // Update matches
            updateState('matches', [...currentMatches, matchData]);
        }

        showMatch();
    }

    setTimeout(() => {
        container.removeChild(card);
        state.currentCardIndex++;
        renderCards();
    }, 300);

    document.dispatchEvent(new CustomEvent('swipe'));
}

function showMatch() {
    audio.play('match');
    particles.emit(window.innerWidth / 2, window.innerHeight / 2, 'heart', 20);
    overlay.style.opacity = '1';
    overlay.classList.add('match-anim');
    setTimeout(() => {
        overlay.style.opacity = '0';
        overlay.classList.remove('match-anim');
    }, 1500);
}

function setupEventListeners() {
    document.getElementById('btn-nope').addEventListener('click', swipeLeft);
    document.getElementById('btn-like').addEventListener('click', swipeRight);

    document.getElementById('btn-super').addEventListener('click', () => {
        if (state.currentCardIndex >= state.characters.length) return;
        audio.play('match'); // Use match sound for super like
        particles.emit(window.innerWidth / 2, window.innerHeight / 2, 'heart', 30); // More hearts
        swipeRight(); // Treat as like for now, but with flair
    });

    document.getElementById('btn-rewind').addEventListener('click', () => {
        if (state.currentCardIndex > 0) {
            state.currentCardIndex--;
            renderCards();
            audio.play('swipe');
        }
    });

    document.getElementById('btn-boost').addEventListener('click', () => {
        // Visual effect only for now
        particles.emit(window.innerWidth / 2, window.innerHeight / 2, 'smoke', 50);
        audio.play('match');
        // TODO: Implement boost logic (show profile to more users)
    });

    document.getElementById('btn-music').addEventListener('click', (e) => {
        const isPlaying = audio.toggleMusic();
        e.target.style.opacity = isPlaying ? '1' : '0.5';
    });

    document.addEventListener('reportUser', () => {
        // Iron Golem animation (simulated with particles/sound)
        audio.play('error');
        particles.emit(window.innerWidth / 2, window.innerHeight / 2, 'smoke', 50);
        alert("Villager Golem has been notified!");
    });

    document.addEventListener('blockUser', () => {
        // Obsidian wall animation (simulated)
        audio.play('error');
        swipeLeft(); // Auto reject
    });

    document.addEventListener('openRealms', () => {
        realmsController.open();
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') swipeLeft();
        if (e.key === 'ArrowRight') swipeRight();
    });
}

function initDrag(card) {
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let currentY = 0;
    let isDragging = false;
    let startTime = 0;

    card.addEventListener('mousedown', start);
    card.addEventListener('touchstart', start, { passive: false });

    function start(e) {
        // Prevent default on touch to avoid scrolling
        if (e.type === 'touchstart') {
            e.preventDefault();
        }
        
        isDragging = true;
        startTime = Date.now();
        startX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
        startY = e.type === 'mousedown' ? e.clientY : e.touches[0].clientY;
        currentX = 0;
        currentY = 0;
        card.style.transition = 'none';
        
        // Remove any existing swipe classes
        card.classList.remove('swiping-left', 'swiping-right');

        document.addEventListener('mousemove', move);
        document.addEventListener('touchmove', move, { passive: false });
        document.addEventListener('mouseup', end);
        document.addEventListener('touchend', end);
    }

    function move(e) {
        if (!isDragging) return;
        
        // Prevent default to avoid scrolling while swiping
        if (e.type === 'touchmove') {
            e.preventDefault();
        }
        
        const clientX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
        const clientY = e.type === 'mousemove' ? e.clientY : e.touches[0].clientY;
        
        currentX = clientX - startX;
        currentY = clientY - startY;
        
        const rotate = currentX * 0.08;
        const opacity = Math.max(0.3, 1 - Math.abs(currentX) / 500);

        // 3D Tilt effect
        const maxTilt = 10;
        const tiltY = (currentX / window.innerWidth) * maxTilt;
        const tiltX = (currentY / window.innerHeight) * -maxTilt * 0.3;

        card.style.transform = `translateX(${currentX}px) translateY(${currentY * 0.3}px) rotate(${rotate}deg) perspective(1000px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
        card.style.opacity = opacity;
        
        // Visual feedback for swipe direction
        const threshold = 50;
        if (currentX > threshold) {
            card.classList.add('swiping-right');
            card.classList.remove('swiping-left');
        } else if (currentX < -threshold) {
            card.classList.add('swiping-left');
            card.classList.remove('swiping-right');
        } else {
            card.classList.remove('swiping-left', 'swiping-right');
        }
    }

    function end(e) {
        if (!isDragging) return;
        isDragging = false;
        
        // Calculate swipe velocity for flick detection
        const endTime = Date.now();
        const duration = endTime - startTime;
        const velocity = Math.abs(currentX) / duration;
        
        card.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        card.classList.remove('swiping-left', 'swiping-right');
        
        document.removeEventListener('mousemove', move);
        document.removeEventListener('touchmove', move);
        document.removeEventListener('mouseup', end);
        document.removeEventListener('touchend', end);

        // Swipe detection - lower threshold for fast flicks
        const swipeThreshold = velocity > 0.5 ? 50 : 100;
        
        if (currentX > swipeThreshold) {
            swipeRight();
        } else if (currentX < -swipeThreshold) {
            swipeLeft();
        } else {
            // Snap back to center
            card.style.transform = 'translateX(0) translateY(0) rotate(0) perspective(1000px) rotateY(0) rotateX(0)';
            card.style.opacity = '1';
        }
    }
}

// Mobile touch event optimizations
function initMobileOptimizations() {
    // Prevent pull-to-refresh on mobile
    document.body.addEventListener('touchmove', (e) => {
        if (e.target.closest('.card-container')) {
            // Allow horizontal swiping but prevent vertical scroll
        }
    }, { passive: false });
    
    // Handle orientation change
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            renderCards();
        }, 100);
    });
    
    // Viewport height fix for mobile browsers (address bar)
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
}

// Initialize mobile optimizations
initMobileOptimizations();

init();
