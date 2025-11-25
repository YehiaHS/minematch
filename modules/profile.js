import { state, updateState } from './state.js';

export class ProfileController {
    constructor() {
        this.overlay = document.getElementById('profile-overlay');
        this.btnProfile = document.getElementById('btn-profile');
        this.btnClose = document.getElementById('btn-profile-close');

        this.nameInput = document.getElementById('profile-name');
        this.bioInput = document.getElementById('profile-bio');
        this.skinInput = document.getElementById('profile-skin');
        this.previewImg = document.getElementById('profile-preview-img');

        this.setupListeners();
        this.loadProfile();
    }

    setupListeners() {
        this.btnProfile.addEventListener('click', () => this.open());
        this.btnClose.addEventListener('click', () => this.close());

        this.nameInput.addEventListener('change', (e) => this.updateProfile('name', e.target.value));
        this.bioInput.addEventListener('change', (e) => this.updateProfile('bio', e.target.value));
        this.skinInput.addEventListener('change', (e) => {
            this.updateProfile('skin', e.target.value);
            this.previewImg.src = e.target.value;
        });

        // Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active class from all
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

                // Add active to clicked
                e.target.classList.add('active');
                document.getElementById(e.target.dataset.tab).classList.add('active');
            });
        });
    }

    loadProfile() {
        // Load from state or defaults
        const profile = state.userProfile || {
            name: 'Steve',
            bio: 'Just a miner.',
            skin: 'https://mc-heads.net/body/Steve/right'
        };

        this.nameInput.value = profile.name;
        this.bioInput.value = profile.bio;
        this.skinInput.value = profile.skin;
        this.previewImg.src = profile.skin;

        // Ensure state is synced
        if (!state.userProfile) {
            updateState('userProfile', profile);
        }
    }

    updateProfile(key, value) {
        const profile = { ...state.userProfile, [key]: value };
        updateState('userProfile', profile);
    }

    open() {
        this.overlay.style.display = 'flex';
        setTimeout(() => this.overlay.style.opacity = '1', 10);
    }

    close() {
        this.overlay.style.opacity = '0';
        setTimeout(() => this.overlay.style.display = 'none', 300);
    }
}
