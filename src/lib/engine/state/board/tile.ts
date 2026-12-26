import type { Vector2 } from "#lib/engine/global/types.ts";

export interface TileData {
    id: string;
    tile: Tile;
    pos: Vector2;
}

export abstract class Tile {
    
    constructor(public readonly name: string) {}

    abstract onDrag(): void;
}