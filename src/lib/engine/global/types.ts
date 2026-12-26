export class Vector2 {
    constructor(public x: number, public y: number) {}

    add(other: Vector2) { return new Vector2(this.x + other.x, this.y + other.y); }
    subtract(other: Vector2) { return new Vector2(this.x - other.x, this.y - other.y); }
    multiply(other: Vector2) { return new Vector2(this.x * other.x, this.y * other.y); }
    divide(other: Vector2) { return new Vector2(this.x / other.x, this.y / other.y); }

    midpoint(other: Vector2) {
        const nx = (this.x + other.x) / 2;
        const ny = (this.y + other.y) / 2;
        return new Vector2(nx, ny);
    }

    midpointInt(other: Vector2) {
        const nx = Math.floor((this.x + other.x) / 2);
        const ny = Math.floor((this.y + other.y) / 2);
        return new Vector2(nx, ny);
    }

    get magnitude() {
        return Math.sqrt((this.x * this.x) + (this.y * this.y));
    }

    get normal() {
        const m = this.magnitude;
        return new Vector2(this.x / m, this.y / m);
    }

    /** The normal UP vector, relative to a 2D array. */
    static get UP() { return new Vector2(0, -1); }
    /** The normal DOWN vector, relative to a 2D array. */
    static get DOWN() { return new Vector2(0, 1); }
    /** The normal RIGHT vector, relative to a 2D array. */
    static get RIGHT() { return new Vector2(1, 0); }
    /** The normal LEFT vector, relative to a 2D array. */
    static get LEFT() { return new Vector2(-1, 0); }   
}