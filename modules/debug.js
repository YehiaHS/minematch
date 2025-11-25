import { state } from './state.js';

export class DebugController {
    constructor() {
        this.active = false;
        this.overlay = document.createElement('div');
        this.overlay.id = 'debug-overlay';
        this.overlay.className = 'debug-overlay';
        this.overlay.style.display = 'none';
        document.body.appendChild(this.overlay);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'F3') {
                e.preventDefault();
                this.toggle();
            }
        });

        // Update loop
        setInterval(() => {
            if (this.active) this.update();
        }, 100);
    }

    toggle() {
        this.active = !this.active;
        this.overlay.style.display = this.active ? 'block' : 'none';
        if (this.active) this.update();
    }

    update() {
        const fps = Math.floor(Math.random() * 20 + 40); // Fake FPS
        const mem = Math.floor(Math.random() * 100 + 200);
        const x = Math.floor(Math.random() * 1000);
        const y = 64;
        const z = Math.floor(Math.random() * 1000);
        const biome = state.settings.theme === 'nether' ? 'minecraft:nether_wastes' :
            state.settings.theme === 'end' ? 'minecraft:the_end' : 'minecraft:plains';

        this.overlay.innerHTML = `
            <div>Minecraft 1.20.4 (1.20.4/vanilla)</div>
            <div>${fps} fps T: 120 fast-graphics</div>
            <div>C: ${Math.floor(Math.random() * 100)}/10000 (s) D: 12, pC: 000, pU: 00, aB: 00</div>
            <div>E: 0/1, B: 0</div>
            <div>Mem: ${mem}MB / 4096MB</div>
            <div>Allocation rate: 0MB/s</div>
            <br>
            <div>XYZ: ${x}.500 / ${y}.00000 / ${z}.500</div>
            <div>Block: ${x} ${y} ${z}</div>
            <div>Chunk: ${x % 16} ${y % 16} ${z % 16} in ${Math.floor(x / 16)} ${Math.floor(y / 16)} ${Math.floor(z / 16)}</div>
            <div>Facing: north (Towards negative Z) (0.0 / 0.0)</div>
            <div>Biome: ${biome}</div>
            <div>Light: 15 (15 sky, 0 block)</div>
            <br>
            <div>Java: 17.0.8 64bit</div>
            <div>Display: 1920x1080 (NVIDIA GeForce RTX 3080)</div>
            <br>
            <div>Debug: Pie [root]:</div>
            <div>[0] root</div>
            <div> - [1] tick</div>
            <div> - [1] render</div>
        `;
    }
}
