import { state } from './state.js';
import { randomInt, sleep, playSound } from './utils.js';

export class RealmsController {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'realms-overlay';
        this.overlay.style.display = 'none';
        this.overlay.innerHTML = `
            <div class="realms-modal">
                <div class="realms-header">
                    <span>Realms (Group Chats)</span>
                    <button id="btn-realms-close" class="btn-close">X</button>
                </div>
                <div class="realms-list" id="realms-list">
                    <!-- Realm Items -->
                </div>
                <div class="realm-chat-area" id="realm-chat-area" style="display:none;">
                    <div class="realm-chat-header">
                        <button id="btn-realm-back" class="btn-text">&lt; Back</button>
                        <span id="realm-title">Realm Name</span>
                    </div>
                    <div class="realm-messages" id="realm-messages"></div>
                    <div class="realm-input-area">
                        <input type="text" id="realm-input" class="mc-input" placeholder="Message Realm...">
                        <button id="btn-realm-send" class="btn-mc">Send</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        this.list = this.overlay.querySelector('#realms-list');
        this.chatArea = this.overlay.querySelector('#realm-chat-area');
        this.messages = this.overlay.querySelector('#realm-messages');
        this.input = this.overlay.querySelector('#realm-input');

        this.realms = [
            { id: 1, name: "SMP Earth", members: ["Technoblade", "Philza", "TommyInnit"], icon: "https://minecraft.wiki/images/Grass_Block_JE7_BE6.png" },
            { id: 2, name: "Hermitcraft", members: ["Grian", "Mumbo", "Scar"], icon: "https://minecraft.wiki/images/Mycelium_JE2_BE2.png" },
            { id: 3, name: "2b2t", members: ["Hacker", "Noob", "Griefer"], icon: "https://minecraft.wiki/images/Obsidian_JE3_BE2.png" },
            { id: 4, name: "Hypixel Lobby", members: ["Steve", "Alex", "MVP+"], icon: "https://minecraft.wiki/images/Beacon_JE4_BE2.png" }
        ];

        this.activeRealm = null;
        this.setupListeners();
        this.renderList();
    }

    setupListeners() {
        this.overlay.querySelector('#btn-realms-close').addEventListener('click', () => this.close());
        this.overlay.querySelector('#btn-realm-back').addEventListener('click', () => this.showList());
        this.overlay.querySelector('#btn-realm-send').addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    open() {
        this.overlay.style.display = 'flex';
        this.showList();
    }

    close() {
        this.overlay.style.display = 'none';
    }

    showList() {
        this.list.style.display = 'grid';
        this.chatArea.style.display = 'none';
    }

    renderList() {
        this.list.innerHTML = '';
        this.realms.forEach(realm => {
            const el = document.createElement('div');
            el.className = 'realm-item';
            el.innerHTML = `
                <img src="${realm.icon}">
                <div class="realm-info">
                    <div class="realm-name">${realm.name}</div>
                    <div class="realm-members">${realm.members.length} members</div>
                </div>
            `;
            el.addEventListener('click', () => this.enterRealm(realm));
            this.list.appendChild(el);
        });
    }

    enterRealm(realm) {
        this.activeRealm = realm;
        this.list.style.display = 'none';
        this.chatArea.style.display = 'flex';
        this.overlay.querySelector('#realm-title').textContent = realm.name;
        this.messages.innerHTML = '';

        // Simulate initial messages
        this.addMessage(realm.members[0], "Welcome to the server!", 'received');
        this.startSimulation();
    }

    sendMessage() {
        const text = this.input.value.trim();
        if (!text) return;

        this.addMessage("You", text, 'sent');
        this.input.value = '';
    }

    addMessage(sender, text, type) {
        const msg = document.createElement('div');
        msg.className = `message ${type}`;
        msg.innerHTML = `<span class="msg-sender">${sender}:</span> ${text}`;
        this.messages.appendChild(msg);
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    async startSimulation() {
        if (!this.activeRealm) return;

        // Simple loop to simulate chatter
        const currentRealmId = this.activeRealm.id;

        while (this.activeRealm && this.activeRealm.id === currentRealmId && this.overlay.style.display === 'flex') {
            await sleep(randomInt(2000, 5000));
            if (!this.activeRealm || this.activeRealm.id !== currentRealmId) break;

            const member = this.activeRealm.members[randomInt(0, this.activeRealm.members.length - 1)];
            const msgs = ["lol", "anyone have wood?", "tp to me", "lag", "nice build", "creeper!", "watch out"];
            this.addMessage(member, msgs[randomInt(0, msgs.length - 1)], 'received');
            playSound('click');
        }
    }
}
