import type { Vector2 } from "#lib/engine/global/types.ts";

export class Window {
    static windows: Window[] = [];

    constructor(
        public id: string, 
        public pos: Vector2,
        public w: number,
        public h: number,
        /** Z-index for layering windows */
        public z: number,
    ) {
        Window.windows.push(this);
    }

    destroy() {
        Window.windows = Window.windows.filter((w) => w.id !== this.id); 
    }

    toFront() {
        
    }

    occupies(pos: Vector2) {
        const highestZ = this.z;
        for (const w of Window.windows) {
            if (highestZ === w.z) {
                console.error("Two windows occupy the same z-value?!");
                return false;
            }

            if (highestZ < w.z) {
                return false;
            }
        }
    }
}