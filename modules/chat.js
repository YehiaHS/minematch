import { state, updateState, subscribe } from './state.js';
import { randomInt, sleep } from './utils.js';

const OPENROUTER_API_KEY = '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';
const GOOGLE_API_KEY = 'AIzaSyBbAD1WVUTUinrcb_iM-p5LFbRPNaoJLLk';

// Feature 1: Message character limit
const MAX_MESSAGE_LENGTH = 500;

// Feature 2: Chat themes
const CHAT_THEMES = {
    default: { bg: '#1a1a2e', msgSent: '#4a7c59', msgReceived: '#3d3d5c' },
    nether: { bg: '#2d0a0a', msgSent: '#8b0000', msgReceived: '#4a1010' },
    end: { bg: '#0a0a1a', msgSent: '#9932cc', msgReceived: '#1a1a3d' },
    ocean: { bg: '#0a1a2d', msgSent: '#1e90ff', msgReceived: '#0a2a4a' },
    forest: { bg: '#0a2d0a', msgSent: '#228b22', msgReceived: '#1a4a1a' }
};

// Feature 3: Emoji categories for Minecraft
const MINECRAFT_EMOJIS = {
    mobs: ['🐷', '🐄', '🐑', '🐔', '🐺', '🐱', '🦜', '🐝', '🦑', '🐢', '🐰', '🦊'],
    items: ['⚔️', '🛡️', '🏹', '⛏️', '🪓', '🎣', '🧪', '🗡️', '💎', '🪣', '🔥', '❄️'],
    blocks: ['🟫', '🟩', '⬛', '🟦', '🟨', '🟧', '🟪', '⬜', '🪨', '🌲', '🍄', '🌸'],
    food: ['🍎', '🥕', '🍞', '🥩', '🍰', '🥧', '🍪', '🫐', '🍉', '🥔', '🎃', '🍯'],
    faces: ['😊', '😂', '🥺', '😎', '🤔', '😱', '💀', '👻', '😈', '🤯', '😴', '🥳'],
    misc: ['💎', '⭐', '❤️', '💔', '🔥', '💧', '⚡', '🌙', '☀️', '🌈', '🎮', '🏆']
};

// Feature 4: Quick replies
const QUICK_REPLIES = [
    'Hey! 👋', 'Let\'s play! 🎮', 'Nice base! 🏠', 'GG! 🏆',
    'Want to trade? 💎', 'Follow me! 🏃', 'Watch out! ⚠️', 'LOL 😂'
];

// Feature 5: Status messages
const STATUS_OPTIONS = ['Online 🟢', 'Away 🟡', 'Busy 🔴', 'Mining ⛏️', 'Building 🏗️', 'Exploring 🗺️'];

// Feature 6: Gift items
const GIFT_ITEMS = [
    { name: 'Diamond 💎', cost: 100, rarity: 'rare' },
    { name: 'Golden Apple 🍎', cost: 50, rarity: 'uncommon' },
    { name: 'Cake 🎂', cost: 25, rarity: 'common' },
    { name: 'Rose 🌹', cost: 10, rarity: 'common' },
    { name: 'Enchanted Book 📖', cost: 75, rarity: 'uncommon' },
    { name: 'Totem of Undying 🗿', cost: 200, rarity: 'legendary' },
    { name: 'Netherite Ingot 🟤', cost: 150, rarity: 'rare' },
    { name: 'Dragon Egg 🥚', cost: 500, rarity: 'legendary' }
];
const OPENROUTER_MODELS = [
    // Google Models
    'google/gemini-2.0-flash-exp:free',
    'google/gemini-2.0-pro-exp-02-05:free',
    'google/gemma-2-9b-it:free',
    'google/gemma-3-27b-it:free',
    'google/gemma-3-12b-it:free',
    'google/gemma-3-4b-it:free',
    'google/gemma-3-1b-it:free',
    // Meta Llama Models
    'meta-llama/llama-3.3-70b-instruct:free',
    'meta-llama/llama-3.2-90b-vision-instruct:free',
    'meta-llama/llama-3.2-11b-vision-instruct:free',
    'meta-llama/llama-3.2-3b-instruct:free',
    'meta-llama/llama-3.2-1b-instruct:free',
    'meta-llama/llama-3.1-405b-instruct:free',
    'meta-llama/llama-3.1-70b-instruct:free',
    'meta-llama/llama-3.1-8b-instruct:free',
    'meta-llama/llama-3-8b-instruct:free',
    // Qwen Models
    'qwen/qwen-2.5-72b-instruct:free',
    'qwen/qwen-2.5-coder-32b-instruct:free',
    'qwen/qwen2.5-vl-72b-instruct:free',
    'qwen/qwen3-30b-a3b:free',
    'qwen/qwen3-32b:free',
    'qwen/qwen3-14b:free',
    'qwen/qwen3-8b:free',
    'qwen/qwen3-4b:free',
    'qwen/qwen3-1.7b:free',
    'qwen/qwen3-0.6b:free',
    // DeepSeek Models
    'deepseek/deepseek-r1:free',
    'deepseek/deepseek-r1-0528:free',
    'deepseek/deepseek-r1-distill-llama-70b:free',
    'deepseek/deepseek-r1-distill-qwen-32b:free',
    'deepseek/deepseek-r1-distill-qwen-14b:free',
    'deepseek/deepseek-chat-v3-0324:free',
    'deepseek/deepseek-chat:free',
    'deepseek/deepseek-prover-v2:free',
    // Mistral Models
    'mistralai/mistral-7b-instruct:free',
    'mistralai/mistral-small-3.1-24b-instruct:free',
    'mistralai/mistral-nemo:free',
    'mistralai/codestral-mamba:free',
    // Microsoft Models
    'microsoft/phi-3-medium-128k-instruct:free',
    'microsoft/phi-3-mini-128k-instruct:free',
    'microsoft/phi-4-reasoning:free',
    'microsoft/mai-ds-r1:free',
    // Nvidia Models
    'nvidia/llama-3.1-nemotron-70b-instruct:free',
    'nvidia/llama-3.3-nemotron-super-49b-v1:free',
    'nvidia/nemotron-nano-12b-v2-vl:free',
    // Other Free Models
    'openai/gpt-oss-20b:free',
    'anthropic/claude-3-haiku:free',
    'cognitivecomputations/dolphin-mixtral-8x7b:free',
    'cognitivecomputations/dolphin-mistral-24b-venice-edition:free',
    'meituan/longcat-flash-chat:free',
    'z-ai/glm-4.5-air:free',
    'huggingfaceh4/zephyr-7b-beta:free',
    'openchat/openchat-7b:free',
    'teknium/openhermes-2.5-mistral-7b:free',
    'nousresearch/nous-capybara-7b:free',
    'nousresearch/hermes-2-pro-llama-3-8b:free',
    'nousresearch/hermes-3-llama-3.1-405b:free',
    'allenai/olmo-7b-instruct:free',
    'databricks/dbrx-instruct:free',
    'cohere/command-r:free',
    'cohere/command-r-plus:free',
    'perplexity/llama-3.1-sonar-small-128k-online:free',
    'openrouter/auto'
];

// ... (OpenRouter config remains same)

export class ChatController {
    constructor() {
        this.overlay = document.getElementById('chat-overlay');
        this.matchList = document.getElementById('match-list');
        this.chatArea = document.getElementById('chat-area');
        this.chatMessages = document.getElementById('chat-messages');
        this.chatInput = document.getElementById('chat-input');
        this.btnSend = document.getElementById('btn-send');
        this.btnClose = document.getElementById('btn-chat-close');
        this.btnBack = document.getElementById('btn-chat-back');

        this.currentMatch = null;
        this.conversationHistory = {}; // Store conversation history per character
        
        // Feature 7: Message read status tracking
        this.messageReadStatus = {};
        
        // Feature 8: Typing state
        this.isTyping = false;
        this.typingTimeout = null;
        
        // Feature 9: Current chat theme
        this.currentTheme = 'default';
        
        // Feature 10: User status
        this.userStatus = 'Online 🟢';
        
        // Feature 11: Favorite matches
        this.favoriteMatches = new Set();
        
        // Feature 12: Blocked users
        this.blockedUsers = new Set();
        
        // Feature 13: Message reactions
        this.messageReactions = {};
        
        // Feature 14: Pinned messages
        this.pinnedMessages = {};
        
        // Feature 15: Chat search history
        this.searchHistory = [];
        
        // Feature 16: Unread message counts
        this.unreadCounts = {};
        
        // Feature 17: Last seen timestamps
        this.lastSeen = {};
        
        // Feature 18: Message drafts
        this.messageDrafts = {};
        
        // Feature 19: Chat notifications enabled
        this.notificationsEnabled = true;
        
        // Feature 20: Sound effects enabled
        this.soundEnabled = true;
        
        // Feature 21: Auto-reply when away
        this.autoReplyEnabled = false;
        this.autoReplyMessage = "I'm away mining! ⛏️ Be back soon!";

        this.setupListeners();
        this.loadSavedData();

        // Subscribe to state changes
        subscribe((newState) => {
            if (this.overlay && this.overlay.style.display === 'flex' && this.matchList && this.matchList.style.display !== 'none') {
                this.renderMatches();
            }
        });
    }
    
    // Feature 22: Load saved chat data from localStorage
    loadSavedData() {
        try {
            const savedHistory = localStorage.getItem('chatHistory');
            if (savedHistory) this.conversationHistory = JSON.parse(savedHistory);
            
            const savedFavorites = localStorage.getItem('favoriteMatches');
            if (savedFavorites) this.favoriteMatches = new Set(JSON.parse(savedFavorites));
            
            const savedBlocked = localStorage.getItem('blockedUsers');
            if (savedBlocked) this.blockedUsers = new Set(JSON.parse(savedBlocked));
            
            const savedTheme = localStorage.getItem('chatTheme');
            if (savedTheme) this.currentTheme = savedTheme;
            
            const savedDrafts = localStorage.getItem('messageDrafts');
            if (savedDrafts) this.messageDrafts = JSON.parse(savedDrafts);
            
            const savedReactions = localStorage.getItem('messageReactions');
            if (savedReactions) this.messageReactions = JSON.parse(savedReactions);
        } catch (e) {
            console.warn('Failed to load saved chat data:', e);
        }
    }
    
    // Feature 23: Save chat data to localStorage
    saveData() {
        try {
            localStorage.setItem('chatHistory', JSON.stringify(this.conversationHistory));
            localStorage.setItem('favoriteMatches', JSON.stringify([...this.favoriteMatches]));
            localStorage.setItem('blockedUsers', JSON.stringify([...this.blockedUsers]));
            localStorage.setItem('chatTheme', this.currentTheme);
            localStorage.setItem('messageDrafts', JSON.stringify(this.messageDrafts));
            localStorage.setItem('messageReactions', JSON.stringify(this.messageReactions));
        } catch (e) {
            console.warn('Failed to save chat data:', e);
        }
    }

    setupListeners() {
        const btnMatches = document.getElementById('btn-matches');
        if (btnMatches) btnMatches.addEventListener('click', () => this.openMatches());
        if (this.btnClose) this.btnClose.addEventListener('click', () => this.close());
        if (this.btnBack) this.btnBack.addEventListener('click', () => this.showMatchList());

        if (this.btnSend) this.btnSend.addEventListener('click', () => this.sendMessage());
        if (this.chatInput) {
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
            
            // Feature 24: Input validation and character counter
            this.chatInput.addEventListener('input', () => {
                this.handleTypingIndicator();
                this.updateCharacterCount();
                this.saveDraft();
            });
        }

        // New buttons with null checks
        const btnEmoji = document.getElementById('btn-emoji');
        const btnGift = document.getElementById('btn-gift');
        const btnUnmatch = document.getElementById('btn-unmatch');
        
        if (btnEmoji) btnEmoji.addEventListener('click', () => this.toggleEmojiPicker());
        if (btnGift) btnGift.addEventListener('click', () => this.toggleGiftPicker());
        if (btnUnmatch) btnUnmatch.addEventListener('click', () => this.unmatch());
        
        // Feature 25: Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (this.overlay && this.overlay.style.display === 'flex') {
                if (e.key === 'Escape') this.close();
                if (e.ctrlKey && e.key === 'f') {
                    e.preventDefault();
                    this.openSearchModal();
                }
            }
        });
    }
    
    // Feature 26: Handle typing indicator
    handleTypingIndicator() {
        if (!this.isTyping) {
            this.isTyping = true;
            this.showTypingStatus(true);
        }
        
        clearTimeout(this.typingTimeout);
        this.typingTimeout = setTimeout(() => {
            this.isTyping = false;
            this.showTypingStatus(false);
        }, 2000);
    }
    
    showTypingStatus(isTyping) {
        // Dispatch event for other components
        document.dispatchEvent(new CustomEvent('userTyping', { 
            detail: { match: this.currentMatch?.name, isTyping } 
        }));
    }
    
    // Feature 27: Update character count
    updateCharacterCount() {
        const count = this.chatInput ? this.chatInput.value.length : 0;
        let counter = document.getElementById('char-counter');
        
        if (!counter && this.chatInput) {
            counter = document.createElement('span');
            counter.id = 'char-counter';
            counter.style.cssText = 'font-size: 10px; color: #888; position: absolute; right: 10px; bottom: 5px;';
            this.chatInput.parentElement.style.position = 'relative';
            this.chatInput.parentElement.appendChild(counter);
        }
        
        if (counter) {
            counter.textContent = `${count}/${MAX_MESSAGE_LENGTH}`;
            counter.style.color = count > MAX_MESSAGE_LENGTH ? '#ff4444' : '#888';
        }
    }
    
    // Feature 28: Save draft message
    saveDraft() {
        if (this.currentMatch && this.chatInput) {
            this.messageDrafts[this.currentMatch.name] = this.chatInput.value;
            this.saveData();
        }
    }
    
    // Feature 29: Load draft message
    loadDraft() {
        if (this.currentMatch && this.chatInput && this.messageDrafts[this.currentMatch.name]) {
            this.chatInput.value = this.messageDrafts[this.currentMatch.name];
            this.updateCharacterCount();
        }
    }

    toggleEmojiPicker() {
        let picker = document.getElementById('emoji-picker-modal');
        
        if (picker) {
            picker.remove();
            return;
        }
        
        picker = document.createElement('div');
        picker.id = 'emoji-picker-modal';
        picker.style.cssText = `
            position: absolute; bottom: 60px; left: 10px; background: #2d2d2d; 
            border-radius: 8px; padding: 10px; z-index: 1000; max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        // Create category tabs
        const tabs = document.createElement('div');
        tabs.style.cssText = 'display: flex; gap: 5px; margin-bottom: 10px; flex-wrap: wrap;';
        
        Object.keys(MINECRAFT_EMOJIS).forEach((category, index) => {
            const tab = document.createElement('button');
            tab.textContent = category.charAt(0).toUpperCase() + category.slice(1);
            tab.style.cssText = `
                padding: 4px 8px; border: none; border-radius: 4px; cursor: pointer;
                background: ${index === 0 ? '#4a7c59' : '#444'}; color: white; font-size: 11px;
            `;
            tab.onclick = () => this.showEmojiCategory(category, picker);
            tabs.appendChild(tab);
        });
        
        picker.appendChild(tabs);
        
        // Emoji grid
        const grid = document.createElement('div');
        grid.id = 'emoji-grid';
        grid.style.cssText = 'display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px;';
        picker.appendChild(grid);
        
        // Quick replies section
        const quickSection = document.createElement('div');
        quickSection.innerHTML = '<div style="color: #888; font-size: 11px; margin: 10px 0 5px;">Quick Replies:</div>';
        const quickGrid = document.createElement('div');
        quickGrid.style.cssText = 'display: flex; flex-wrap: wrap; gap: 5px;';
        
        QUICK_REPLIES.forEach(reply => {
            const btn = document.createElement('button');
            btn.textContent = reply;
            btn.style.cssText = 'padding: 4px 8px; border: none; border-radius: 4px; background: #444; color: white; cursor: pointer; font-size: 11px;';
            btn.onclick = () => {
                if (this.chatInput) this.chatInput.value = reply;
                picker.remove();
            };
            quickGrid.appendChild(btn);
        });
        
        quickSection.appendChild(quickGrid);
        picker.appendChild(quickSection);
        
        this.chatArea.appendChild(picker);
        this.showEmojiCategory('mobs', picker);
    }
    
    showEmojiCategory(category, picker) {
        const grid = picker.querySelector('#emoji-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        MINECRAFT_EMOJIS[category].forEach(emoji => {
            const btn = document.createElement('button');
            btn.textContent = emoji;
            btn.style.cssText = 'font-size: 20px; padding: 5px; border: none; background: transparent; cursor: pointer; border-radius: 4px;';
            btn.onmouseover = () => btn.style.background = '#444';
            btn.onmouseout = () => btn.style.background = 'transparent';
            btn.onclick = () => {
                if (this.chatInput) {
                    this.chatInput.value += emoji;
                    this.updateCharacterCount();
                }
            };
            grid.appendChild(btn);
        });
    }

    toggleGiftPicker() {
        let picker = document.getElementById('gift-picker-modal');
        
        if (picker) {
            picker.remove();
            return;
        }
        
        picker = document.createElement('div');
        picker.id = 'gift-picker-modal';
        picker.style.cssText = `
            position: absolute; bottom: 60px; right: 10px; background: #2d2d2d; 
            border-radius: 8px; padding: 15px; z-index: 1000; min-width: 250px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        picker.innerHTML = `
            <div style="color: #fff; font-weight: bold; margin-bottom: 10px;">Send a Gift 🎁</div>
            <div style="color: #888; font-size: 11px; margin-bottom: 10px;">Your emeralds: ${state.emeralds || 0} 💎</div>
        `;
        
        const giftGrid = document.createElement('div');
        giftGrid.style.cssText = 'display: grid; gap: 8px;';
        
        GIFT_ITEMS.forEach(gift => {
            const btn = document.createElement('button');
            const canAfford = (state.emeralds || 0) >= gift.cost;
            btn.innerHTML = `
                <span>${gift.name}</span>
                <span style="color: ${canAfford ? '#4a7c59' : '#ff4444'}">${gift.cost} 💎</span>
            `;
            btn.style.cssText = `
                display: flex; justify-content: space-between; padding: 8px 12px; 
                border: none; border-radius: 4px; cursor: ${canAfford ? 'pointer' : 'not-allowed'};
                background: ${canAfford ? '#444' : '#333'}; color: white; opacity: ${canAfford ? 1 : 0.5};
            `;
            if (canAfford) {
                btn.onclick = () => this.sendGift(gift);
            }
            giftGrid.appendChild(btn);
        });
        
        picker.appendChild(giftGrid);
        this.chatArea.appendChild(picker);
    }
    
    // Feature 30: Send gift functionality
    sendGift(gift) {
        if ((state.emeralds || 0) < gift.cost) {
            alert('Not enough emeralds! 💎');
            return;
        }
        
        updateState('emeralds', (state.emeralds || 0) - gift.cost);
        
        const giftMessage = `🎁 Sent ${gift.name} to ${this.currentMatch.name}!`;
        this.addMessage(giftMessage, 'sent gift');
        
        // Close picker
        const picker = document.getElementById('gift-picker-modal');
        if (picker) picker.remove();
        
        // Play gift sound
        document.dispatchEvent(new CustomEvent('playSound', { detail: 'levelup' }));
        
        // AI responds to gift
        setTimeout(() => {
            const responses = [
                `Wow, thank you for the ${gift.name}! 🥰`,
                `A ${gift.name}?! You're so sweet! 💕`,
                `*happily accepts ${gift.name}* Thank you! ✨`
            ];
            this.addMessage(responses[randomInt(0, responses.length - 1)], 'received');
        }, 1500);
        
        this.saveData();
    }

    unmatch() {
        if (!this.currentMatch) return;
        
        if (confirm(`Unmatch with ${this.currentMatch.name}?`)) {
            // Remove from matches
            const updatedMatches = (state.matches || []).filter(m => m.name !== this.currentMatch.name);
            updateState('matches', updatedMatches);
            
            // Clear conversation history
            delete this.conversationHistory[this.currentMatch.name];
            delete this.messageDrafts[this.currentMatch.name];
            this.saveData();
            
            this.showMatchList();
        }
    }
    
    // Feature 31: Block user
    blockUser(matchName) {
        if (confirm(`Block ${matchName}? They won't be able to message you.`)) {
            this.blockedUsers.add(matchName);
            this.saveData();
            alert(`${matchName} has been blocked.`);
        }
    }
    
    // Feature 32: Toggle favorite match
    toggleFavorite(matchName) {
        if (this.favoriteMatches.has(matchName)) {
            this.favoriteMatches.delete(matchName);
        } else {
            this.favoriteMatches.add(matchName);
        }
        this.saveData();
        this.renderMatches();
    }
    
    // Feature 33: Search messages
    openSearchModal() {
        let modal = document.getElementById('search-modal');
        if (modal) {
            modal.remove();
            return;
        }
        
        modal = document.createElement('div');
        modal.id = 'search-modal';
        modal.style.cssText = `
            position: absolute; top: 50px; left: 50%; transform: translateX(-50%);
            background: #2d2d2d; border-radius: 8px; padding: 15px; z-index: 1000;
            min-width: 300px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        modal.innerHTML = `
            <input type="text" id="search-input" placeholder="Search messages..." 
                style="width: 100%; padding: 8px; border-radius: 4px; border: none; margin-bottom: 10px; background: #444; color: white;">
            <div id="search-results" style="max-height: 200px; overflow-y: auto;"></div>
        `;
        
        this.overlay.appendChild(modal);
        
        const searchInput = document.getElementById('search-input');
        searchInput.focus();
        searchInput.addEventListener('input', (e) => this.searchMessages(e.target.value));
    }
    
    searchMessages(query) {
        const results = document.getElementById('search-results');
        if (!results || !query.trim()) {
            if (results) results.innerHTML = '';
            return;
        }
        
        const matches = [];
        Object.entries(this.conversationHistory).forEach(([name, messages]) => {
            messages.forEach((msg, idx) => {
                if (msg.content.toLowerCase().includes(query.toLowerCase())) {
                    matches.push({ name, content: msg.content, index: idx });
                }
            });
        });
        
        results.innerHTML = matches.length ? matches.map(m => `
            <div style="padding: 8px; background: #444; border-radius: 4px; margin-bottom: 5px; cursor: pointer;">
                <div style="font-size: 11px; color: #888;">${m.name}</div>
                <div style="color: white;">${m.content.substring(0, 50)}...</div>
            </div>
        `).join('') : '<div style="color: #888; text-align: center;">No results found</div>';
    }
    
    // Feature 34: Set chat theme
    setChatTheme(themeName) {
        if (CHAT_THEMES[themeName]) {
            this.currentTheme = themeName;
            const theme = CHAT_THEMES[themeName];
            
            if (this.chatArea) {
                this.chatArea.style.background = theme.bg;
            }
            
            this.saveData();
        }
    }
    
    // Feature 35: Export chat history
    exportChatHistory(matchName) {
        const history = this.conversationHistory[matchName];
        if (!history || history.length === 0) {
            alert('No messages to export!');
            return;
        }
        
        const text = history.map(m => `[${m.role}]: ${m.content}`).join('\n');
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat_with_${matchName}.txt`;
        a.click();
        
        URL.revokeObjectURL(url);
    }
    
    // Feature 36: Clear chat history
    clearChatHistory(matchName) {
        if (confirm(`Clear all messages with ${matchName}?`)) {
            this.conversationHistory[matchName] = [];
            if (this.chatMessages) this.chatMessages.innerHTML = '';
            this.saveData();
        }
    }

    openMatches() {
        this.overlay.style.display = 'flex';
        this.showMatchList();

        // Add Realms Button if not exists
        if (!this.overlay.querySelector('#btn-open-realms')) {
            const btn = document.createElement('button');
            btn.id = 'btn-open-realms';
            btn.className = 'btn-mc';
            btn.textContent = 'Realms 🌎';
            btn.style.width = '100%';
            btn.style.marginBottom = '10px';
            btn.onclick = () => {
                document.dispatchEvent(new CustomEvent('openRealms'));
            };
            this.matchList.parentNode.insertBefore(btn, this.matchList);
        }
    }

    close() {
        // Save draft before closing
        this.saveDraft();
        this.overlay.style.display = 'none';
        
        // Close any open pickers
        const emojiPicker = document.getElementById('emoji-picker-modal');
        const giftPicker = document.getElementById('gift-picker-modal');
        const searchModal = document.getElementById('search-modal');
        if (emojiPicker) emojiPicker.remove();
        if (giftPicker) giftPicker.remove();
        if (searchModal) searchModal.remove();
    }

    showMatchList() {
        if (this.matchList) this.matchList.style.display = 'grid';
        if (this.chatArea) this.chatArea.style.display = 'none';
        
        const btnUnmatch = document.getElementById('btn-unmatch');
        const btnBack = document.getElementById('btn-chat-back');
        const chatPartnerName = document.getElementById('chat-partner-name');
        
        if (btnUnmatch) btnUnmatch.style.display = 'none';
        if (btnBack) btnBack.style.display = 'none';
        if (chatPartnerName) chatPartnerName.textContent = 'Matches';
        
        this.renderMatches();
    }

    showChat(match) {
        // Check if blocked
        if (this.blockedUsers.has(match.name)) {
            alert(`${match.name} is blocked. Unblock them to chat.`);
            return;
        }
        
        this.currentMatch = match;
        if (this.matchList) this.matchList.style.display = 'none';
        if (this.chatArea) this.chatArea.style.display = 'flex';
        if (this.chatMessages) this.chatMessages.innerHTML = '';
        
        const chatPartnerName = document.getElementById('chat-partner-name');
        const btnUnmatch = document.getElementById('btn-unmatch');
        const btnBack = document.getElementById('btn-chat-back');
        
        if (chatPartnerName) chatPartnerName.textContent = match.name;
        if (btnUnmatch) btnUnmatch.style.display = 'block';
        if (btnBack) btnBack.style.display = 'block';

        // Initialize conversation history for this character if not exists
        if (!this.conversationHistory[match.name]) {
            this.conversationHistory[match.name] = [];
        }

        // Load previous messages if any
        this.conversationHistory[match.name].forEach((msg, idx) => {
            this.addMessage(msg.content, msg.role === 'user' ? 'sent' : 'received', idx);
        });
        
        // Load draft
        this.loadDraft();
        
        // Mark unread as read
        this.unreadCounts[match.name] = 0;
        
        // Update last seen
        this.lastSeen[match.name] = new Date().toISOString();
        
        // Apply theme
        this.setChatTheme(this.currentTheme);
    }

    renderMatches() {
        if (!this.matchList) return;
        
        this.matchList.innerHTML = '';
        // Mock matches if none
        const matches = (state.matches && state.matches.length > 0) ? state.matches : [
            { name: 'Alex', image: 'https://mc-heads.net/body/Alex/right', bio: 'Builder and adventurer. Loves exploring and crafting.', type: 'player' },
            { name: 'Villager', image: 'https://mc-heads.net/body/MHF_Villager/right', bio: 'Hrrrm. Do you have emeralds?', type: 'passive' },
            { name: 'Creeper', image: 'https://mc-heads.net/body/MHF_Creeper/right', bio: 'Sssss... That\'s a nice everything you have there.', type: 'hostile' }
        ];
        
        // Sort: favorites first, then by last message
        const sortedMatches = [...matches].sort((a, b) => {
            const aFav = this.favoriteMatches.has(a.name) ? 1 : 0;
            const bFav = this.favoriteMatches.has(b.name) ? 1 : 0;
            return bFav - aFav;
        });

        sortedMatches.forEach(match => {
            // Skip blocked users
            if (this.blockedUsers.has(match.name)) return;
            
            const el = document.createElement('div');
            el.className = 'match-item';
            
            const isFavorite = this.favoriteMatches.has(match.name);
            const unreadCount = this.unreadCounts[match.name] || 0;
            
            el.innerHTML = `
                <img src="${match.image}" onerror="this.src='assets/images/default-avatar.png'">
                <div class="match-name">${match.name} ${isFavorite ? '⭐' : ''}</div>
                ${unreadCount > 0 ? `<span class="unread-badge">${unreadCount}</span>` : ''}
            `;
            el.addEventListener('click', () => this.showChat(match));
            
            // Right-click for context menu
            el.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                this.showMatchContextMenu(e, match);
            });
            
            this.matchList.appendChild(el);
        });
    }
    
    // Feature 37: Context menu for matches
    showMatchContextMenu(e, match) {
        // Remove existing menu
        const existingMenu = document.getElementById('match-context-menu');
        if (existingMenu) existingMenu.remove();
        
        const menu = document.createElement('div');
        menu.id = 'match-context-menu';
        menu.style.cssText = `
            position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
            background: #2d2d2d; border-radius: 8px; padding: 5px 0; z-index: 2000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3); min-width: 150px;
        `;
        
        const isFavorite = this.favoriteMatches.has(match.name);
        
        const options = [
            { label: isFavorite ? '⭐ Unfavorite' : '⭐ Favorite', action: () => this.toggleFavorite(match.name) },
            { label: '📤 Export Chat', action: () => this.exportChatHistory(match.name) },
            { label: '🗑️ Clear History', action: () => this.clearChatHistory(match.name) },
            { label: '🚫 Block', action: () => this.blockUser(match.name) }
        ];
        
        options.forEach(opt => {
            const item = document.createElement('div');
            item.textContent = opt.label;
            item.style.cssText = 'padding: 8px 15px; cursor: pointer; color: white;';
            item.onmouseover = () => item.style.background = '#444';
            item.onmouseout = () => item.style.background = 'transparent';
            item.onclick = () => {
                opt.action();
                menu.remove();
            };
            menu.appendChild(item);
        });
        
        document.body.appendChild(menu);
        
        // Close on click outside
        setTimeout(() => {
            document.addEventListener('click', function closeMenu() {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }, { once: true });
        }, 0);
    }

    sendMessage() {
        if (!this.chatInput || !this.currentMatch) return;
        
        const text = this.chatInput.value.trim();
        if (!text) return;
        
        // Feature 38: Message length validation
        if (text.length > MAX_MESSAGE_LENGTH) {
            alert(`Message too long! Maximum ${MAX_MESSAGE_LENGTH} characters.`);
            return;
        }

        this.addMessage(text, 'sent');
        this.chatInput.value = '';
        
        // Clear draft
        delete this.messageDrafts[this.currentMatch.name];
        this.updateCharacterCount();

        // Add to conversation history
        if (!this.conversationHistory[this.currentMatch.name]) {
            this.conversationHistory[this.currentMatch.name] = [];
        }
        this.conversationHistory[this.currentMatch.name].push({
            role: 'user',
            content: text,
            timestamp: new Date().toISOString()
        });
        
        this.saveData();

        // Get AI response
        this.getAIResponse(text);
    }

    addMessage(text, type, messageIndex = null) {
        if (!this.chatMessages) return;
        
        const msg = document.createElement('div');
        msg.className = `message ${type}`;
        msg.dataset.index = messageIndex ?? this.chatMessages.children.length;
        
        // Feature 39: Message timestamp
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        msg.innerHTML = `
            <div class="message-content">${this.formatMessage(text)}</div>
            <div class="message-meta">
                <span class="message-time">${timestamp}</span>
            </div>
        `;
        
        // Feature 40: Double-click to react
        msg.addEventListener('dblclick', () => this.showReactionPicker(msg));
        
        // Feature 41: Long press to show options (mobile)
        let pressTimer;
        msg.addEventListener('touchstart', () => {
            pressTimer = setTimeout(() => this.showMessageOptions(msg), 500);
        });
        msg.addEventListener('touchend', () => clearTimeout(pressTimer));
        
        this.chatMessages.appendChild(msg);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    // Feature 42: Format message with links and mentions
    formatMessage(text) {
        // Convert URLs to links
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        text = text.replace(urlRegex, '<a href="$1" target="_blank" style="color: #4a9fff;">$1</a>');
        
        // Convert @mentions
        text = text.replace(/@(\w+)/g, '<span style="color: #4a7c59; font-weight: bold;">@$1</span>');
        
        return text;
    }
    
    // Feature 43: Show reaction picker
    showReactionPicker(messageEl) {
        const existing = document.getElementById('reaction-picker');
        if (existing) existing.remove();
        
        const reactions = ['❤️', '😂', '😮', '😢', '😡', '👍', '💎', '⚔️'];
        
        const picker = document.createElement('div');
        picker.id = 'reaction-picker';
        picker.style.cssText = `
            position: absolute; background: #2d2d2d; border-radius: 20px;
            padding: 5px 10px; display: flex; gap: 5px; z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        reactions.forEach(r => {
            const btn = document.createElement('button');
            btn.textContent = r;
            btn.style.cssText = 'background: none; border: none; font-size: 18px; cursor: pointer; padding: 5px;';
            btn.onclick = () => {
                this.addReaction(messageEl, r);
                picker.remove();
            };
            picker.appendChild(btn);
        });
        
        const rect = messageEl.getBoundingClientRect();
        picker.style.top = `${rect.top - 50}px`;
        picker.style.left = `${rect.left}px`;
        
        document.body.appendChild(picker);
        
        setTimeout(() => {
            document.addEventListener('click', function close() {
                picker.remove();
                document.removeEventListener('click', close);
            }, { once: true });
        }, 0);
    }
    
    // Feature 44: Add reaction to message
    addReaction(messageEl, reaction) {
        let reactionsEl = messageEl.querySelector('.message-reactions');
        
        if (!reactionsEl) {
            reactionsEl = document.createElement('div');
            reactionsEl.className = 'message-reactions';
            reactionsEl.style.cssText = 'font-size: 14px; margin-top: 5px;';
            messageEl.appendChild(reactionsEl);
        }
        
        // Toggle reaction
        if (reactionsEl.textContent.includes(reaction)) {
            reactionsEl.textContent = reactionsEl.textContent.replace(reaction, '');
        } else {
            reactionsEl.textContent += reaction;
        }
        
        // Save to storage
        const msgIndex = messageEl.dataset.index;
        if (this.currentMatch && msgIndex) {
            if (!this.messageReactions[this.currentMatch.name]) {
                this.messageReactions[this.currentMatch.name] = {};
            }
            this.messageReactions[this.currentMatch.name][msgIndex] = reactionsEl.textContent;
            this.saveData();
        }
    }
    
    // Feature 45: Show message options menu
    showMessageOptions(messageEl) {
        const existing = document.getElementById('message-options');
        if (existing) existing.remove();
        
        const menu = document.createElement('div');
        menu.id = 'message-options';
        menu.style.cssText = `
            position: absolute; background: #2d2d2d; border-radius: 8px;
            padding: 5px 0; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        const options = [
            { label: '📋 Copy', action: () => navigator.clipboard.writeText(messageEl.querySelector('.message-content')?.textContent || '') },
            { label: '💬 Reply', action: () => this.replyToMessage(messageEl) },
            { label: '📌 Pin', action: () => this.pinMessage(messageEl) }
        ];
        
        options.forEach(opt => {
            const item = document.createElement('div');
            item.textContent = opt.label;
            item.style.cssText = 'padding: 8px 15px; cursor: pointer; color: white;';
            item.onclick = () => {
                opt.action();
                menu.remove();
            };
            menu.appendChild(item);
        });
        
        const rect = messageEl.getBoundingClientRect();
        menu.style.top = `${rect.bottom + 5}px`;
        menu.style.left = `${rect.left}px`;
        
        document.body.appendChild(menu);
        
        setTimeout(() => {
            document.addEventListener('click', function close() {
                menu.remove();
                document.removeEventListener('click', close);
            }, { once: true });
        }, 0);
    }
    
    // Feature 46: Reply to message
    replyToMessage(messageEl) {
        const content = messageEl.querySelector('.message-content')?.textContent || '';
        if (this.chatInput) {
            this.chatInput.value = `> ${content.substring(0, 30)}...\n`;
            this.chatInput.focus();
        }
    }
    
    // Feature 47: Pin message
    pinMessage(messageEl) {
        const content = messageEl.querySelector('.message-content')?.textContent || '';
        if (this.currentMatch) {
            if (!this.pinnedMessages[this.currentMatch.name]) {
                this.pinnedMessages[this.currentMatch.name] = [];
            }
            this.pinnedMessages[this.currentMatch.name].push(content);
            alert('Message pinned! 📌');
            this.saveData();
        }
    }

    async getAIResponse(userMessage) {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.style.display = 'block';

        // Try each model in sequence
        for (let i = 0; i < OPENROUTER_MODELS.length; i++) {
            const model = OPENROUTER_MODELS[i];

            try {
                const reply = await this.callOpenRouterAPI(model);

                if (reply) {
                    this.handleSuccessfulResponse(reply, indicator);
                    return;
                }
            } catch (error) {
                console.warn(`Model ${model} failed:`, error.message);
                // Continue to next model
                continue;
            }
        }

        // Try Google Gemini Fallback
        try {
            console.log('Trying Google Gemini Fallback...');
            const reply = await this.callGoogleGemini();
            if (reply) {
                this.handleSuccessfulResponse(reply, indicator);
                return;
            }
        } catch (error) {
            console.warn('Google Gemini failed:', error.message);
        }

        // All models failed - use fallback responses
        console.warn('⚠️ All AI models failed - using fallback responses');
        if (indicator) indicator.style.display = 'none';

        if (!this.allModelsFailedWarningShown) {
            this.allModelsFailedWarningShown = true;
            setTimeout(() => {
                alert('⚠️ All AI models are currently rate-limited.\nUsing fun character-specific responses instead!');
            }, 500);
        }

        // Fallback to mock response
        await sleep(1000);
        const fallbackResponses = this.getFallbackResponses(this.currentMatch);
        const reply = fallbackResponses[randomInt(0, fallbackResponses.length - 1)];
        this.addMessage(reply, 'received');

        // Mark as read
        this.markAsRead();
        this.saveData();
    }

    handleSuccessfulResponse(reply, indicator) {
        if (indicator) indicator.style.display = 'none';

        // Add to conversation history
        if (this.currentMatch && this.conversationHistory[this.currentMatch.name]) {
            this.conversationHistory[this.currentMatch.name].push({
                role: 'assistant',
                content: reply,
                timestamp: new Date().toISOString()
            });
        }

        this.addMessage(reply, 'received');
        this.markAsRead();
        this.saveData();

        // Play sound if enabled
        if (this.soundEnabled) {
            const event = new CustomEvent('playSound', { detail: 'match' });
            document.dispatchEvent(event);
        }
        
        // Show notification if enabled and window not focused
        if (this.notificationsEnabled && !document.hasFocus()) {
            this.showNotification(this.currentMatch?.name || 'Match', reply);
        }
    }
    
    // Feature 48: Show browser notification
    showNotification(title, body) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(`💬 ${title}`, { body: body.substring(0, 100), icon: 'assets/images/icon.png' });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission();
        }
    }

    markAsRead() {
        if (!this.chatMessages) return;
        
        const lastSent = Array.from(this.chatMessages.querySelectorAll('.message.sent')).pop();
        if (lastSent && !lastSent.querySelector('.read-receipt')) {
            const readReceipt = document.createElement('span');
            readReceipt.className = 'read-receipt';
            readReceipt.textContent = ' 🗺 Read';
            lastSent.appendChild(readReceipt);
        }
    }

    async callOpenRouterAPI(model) {
        // Build character personality prompt
        const character = this.currentMatch;
        const systemPrompt = this.buildCharacterPrompt(character);

        // Prepare conversation history
        const messages = [
            {
                role: 'system',
                content: systemPrompt
            },
            ...this.conversationHistory[character.name].map(msg => ({
                role: msg.role === 'user' ? 'user' : 'assistant',
                content: msg.content
            }))
        ];

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.href,
                'X-Title': 'MineMatch'
            },
            body: JSON.stringify({
                model: model,
                messages: messages,
                max_tokens: 150,
                temperature: 0.8
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));

            if (response.status === 429) {
                throw new Error('RATE_LIMIT');
            }
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.choices && data.choices[0] && data.choices[0].message) {
            return data.choices[0].message.content;
        }

        throw new Error('Invalid API response');
    }

    async callGoogleGemini() {
        const character = this.currentMatch;
        const systemPrompt = this.buildCharacterPrompt(character);

        // Sanitize history: Merge consecutive messages from the same role
        const rawHistory = this.conversationHistory[character.name];
        const sanitizedHistory = [];

        if (rawHistory.length > 0) {
            let currentMsg = {
                role: rawHistory[0].role === 'user' ? 'user' : 'model',
                parts: [{ text: rawHistory[0].content }]
            };

            for (let i = 1; i < rawHistory.length; i++) {
                const nextRole = rawHistory[i].role === 'user' ? 'user' : 'model';
                if (nextRole === currentMsg.role) {
                    // Merge content
                    currentMsg.parts[0].text += '\n' + rawHistory[i].content;
                } else {
                    // Push current and start new
                    sanitizedHistory.push(currentMsg);
                    currentMsg = {
                        role: nextRole,
                        parts: [{ text: rawHistory[i].content }]
                    };
                }
            }
            sanitizedHistory.push(currentMsg);
        }

        // Ensure the last message is from the user (Gemini requirement)
        if (sanitizedHistory.length > 0 && sanitizedHistory[sanitizedHistory.length - 1].role === 'model') {
            // This shouldn't happen in normal flow, but just in case
            sanitizedHistory.push({ role: 'user', parts: [{ text: '...' }] });
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GOOGLE_API_KEY}`;

        const body = {
            contents: sanitizedHistory,
            system_instruction: {
                parts: [{ text: systemPrompt }]
            },
            generationConfig: {
                maxOutputTokens: 150,
                temperature: 0.8
            }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Google Gemini API Error Details:', errorText);
                throw new Error(`Google API Error: ${response.status} - ${errorText}`);
            }

            const data = await response.json();

            if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
                return data.candidates[0].content.parts[0].text;
            }
            throw new Error('Invalid Google API response structure');
        } catch (error) {
            console.error('Call to Google Gemini failed:', error);
            throw error;
        }
    }

    buildCharacterPrompt(character) {
        const personality = this.getPersonalityTraits(character);

        return `You are ${character.name} from Minecraft. ${character.bio || ''}

Personality traits: ${personality}

Respond to messages in character, keeping responses SHORT (1-2 sentences max). Use Minecraft-themed language and references. ${character.type === 'hostile' ? 'You are somewhat aggressive or mischievous.' : character.type === 'passive' ? 'You are friendly and helpful.' : 'You are cautious but can be friendly.'} Stay in character at all times.`;
    }

    getPersonalityTraits(character) {
        const traits = {
            'Creeper': 'Explosive personality, makes hissing sounds (Sssss), threatening but playful',
            'Villager': 'Says "Hrrm" a lot, obsessed with emeralds and trading, speaks in broken English',
            'Enderman': 'Mysterious, teleports randomly in conversation, gets angry if looked at directly, speaks cryptically',
            'Zombie': 'Groans a lot, slow thinking, speaks in broken sentences, hungry',
            'Alex': 'Adventurous, confident, loves building and exploring',
            'Steve': 'Classic miner, hardworking, resourceful, friendly',
            'Ender Dragon': 'Majestic, powerful, speaks regally, ruler of The End',
            'Wither': 'Dark, destructive, speaks ominously',
            'Pig': 'Oinks, loves carrots, simple-minded but sweet',
            'Wolf': 'Loyal, protective, playful, loves bones',
            'Skeleton': 'Bone-dry humor, likes archery, rattles when nervous',
            'Spider': 'Creepy, climbs walls, speaks in hisses, nocturnal',
            'Iron Golem': 'Strong and protective, loves villagers, gentle giant',
            'Cat': 'Independent, loves fish, scares creepers away',
            'Parrot': 'Colorful, mimics sounds, loves music and dancing',
            'Bee': 'Buzzy, hardworking, loves flowers and honey',
            'Axolotl': 'Cute, aquatic, loves to help in water battles',
            'Fox': 'Sneaky, loves berries, holds items in mouth',
            'Witch': 'Mysterious, brews potions, cackles occasionally',
            'Ghast': 'Emotional, cries a lot, shoots fireballs when upset'
        };

        return traits[character.name] || `A ${character.type || 'mysterious'} Minecraft mob with a unique personality`;
    }

    getFallbackResponses(character) {
        const responses = {
            'Creeper': ['Sssss...', 'That\'s a nice everything you have there...', '*hisses*', 'Boom?', 'I just want a hug! 💚', '*ticking noises*', 'Don\'t run away!'],
            'Villager': ['Hrrrm.', 'Do you have emeralds?', 'Hrrrm hrrrm!', 'Trade?', 'Best deal in town!', '*adjusts nose*', '3 emeralds for that!'],
            'Enderman': ['...', '*teleports*', 'Don\'t look at me.', '*stares*', '*picks up grass block*', 'The End awaits...', '*vanishes*'],
            'Zombie': ['Uuuugh...', 'Brains...', 'Grrrr...', '*groans*', '*shuffles closer*', 'Sun... bad...', '*reaches out*'],
            'Alex': ['Want to go on an adventure? 🗺️', 'I found diamonds yesterday!', 'Let\'s build something cool!', 'Have you seen the new update?'],
            'Steve': ['Mining away! ⛏️', 'Hmm, nice crafting!', 'Watch out for mobs!', 'Need some torches?', 'Day 100 in my survival world!'],
            'Skeleton': ['*rattles bones*', 'Care for an arrow? 🏹', 'These bones are genuine!', '*takes aim*', 'Sun? No thanks.'],
            'Spider': ['*hisses*', 'Eight eyes see all... 🕷️', '*climbs wall*', 'Come into my web~', 'Night is my time!'],
            'Wolf': ['*wags tail*', 'Woof! 🐺', '*tilts head*', 'Got any bones?', '*pants happily*', 'I\'ll protect you!'],
            'Pig': ['Oink! 🐷', '*snorts*', 'Carrots? 🥕', 'Oink oink!', '*rolls in mud*', 'I\'m not bacon!'],
            'Bee': ['Bzzzz! 🐝', '*pollinates flower*', 'Honey time!', 'Bzz bzz!', '*wiggles antennae*', 'Flowers are life!'],
            'Cat': ['Meow~ 🐱', '*knocks item off shelf*', 'Fish? 🐟', '*purrs*', '*ignores you*', 'Creepers fear me!'],
            'Iron Golem': ['*offers flower* 🌸', '...', '*clanks protectively*', 'Villagers... safe.', '*stares stoically*'],
            'Witch': ['Hehehe~ 🧙‍♀️', '*stirs cauldron*', 'Want a potion?', '*cackles*', 'Eye of spider...'],
            'default': ['Nice pickaxe!', 'Let\'s go mining.', 'I like your base.', 'Want to explore together?', 'Have you seen any diamonds?', 'Watch out for creepers!']
        };

        return responses[character?.name] || responses['default'];
    }
    
    // Feature 49: Get online status text
    getOnlineStatus(matchName) {
        const lastSeenTime = this.lastSeen[matchName];
        if (!lastSeenTime) return 'Never seen';
        
        const diff = Date.now() - new Date(lastSeenTime).getTime();
        const minutes = Math.floor(diff / 60000);
        
        if (minutes < 1) return 'Online now 🟢';
        if (minutes < 60) return `${minutes}m ago`;
        if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
        return `${Math.floor(minutes / 1440)}d ago`;
    }
    
    // Feature 50: Toggle notifications
    toggleNotifications() {
        this.notificationsEnabled = !this.notificationsEnabled;
        return this.notificationsEnabled;
    }
    
    // Feature 51: Toggle sound
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        return this.soundEnabled;
    }
    
    // Feature 52: Set user status
    setUserStatus(status) {
        if (STATUS_OPTIONS.includes(status)) {
            this.userStatus = status;
        }
    }
    
    // Feature 53: Get conversation stats
    getConversationStats(matchName) {
        const history = this.conversationHistory[matchName] || [];
        const userMessages = history.filter(m => m.role === 'user');
        const aiMessages = history.filter(m => m.role === 'assistant');
        
        return {
            totalMessages: history.length,
            userMessages: userMessages.length,
            aiMessages: aiMessages.length,
            avgUserLength: userMessages.length ? Math.round(userMessages.reduce((sum, m) => sum + m.content.length, 0) / userMessages.length) : 0
        };
    }
    
    // Feature 54: Suggest conversation starters
    getSuggestedStarters(character) {
        const starters = {
            'Creeper': ['Why do you explode?', 'Are you friendly?', 'Nice green color!'],
            'Villager': ['What trades do you have?', 'Where is your village?', 'Do you like emeralds?'],
            'Alex': ['What have you built lately?', 'Found any treasure?', 'Want to team up?'],
            'Steve': ['How long have you played?', 'What\'s your favorite biome?', 'Show me your base!'],
            'default': ['Hey there!', 'What\'s up?', 'Want to chat?', 'Tell me about yourself!']
        };
        
        return starters[character?.name] || starters['default'];
    }
    
    // Feature 55: Auto-reply functionality
    async handleAutoReply(matchName) {
        if (!this.autoReplyEnabled || this.userStatus !== 'Away 🟡') return;
        
        await sleep(2000);
        this.addMessage(this.autoReplyMessage, 'sent');
        
        if (!this.conversationHistory[matchName]) {
            this.conversationHistory[matchName] = [];
        }
        this.conversationHistory[matchName].push({
            role: 'user',
            content: this.autoReplyMessage,
            timestamp: new Date().toISOString(),
            isAutoReply: true
        });
        
        this.saveData();
    }
    
    // Feature 56: Set auto-reply message
    setAutoReplyMessage(message) {
        this.autoReplyMessage = message;
    }
    
    // Feature 57: Toggle auto-reply
    toggleAutoReply() {
        this.autoReplyEnabled = !this.autoReplyEnabled;
        return this.autoReplyEnabled;
    }
}
