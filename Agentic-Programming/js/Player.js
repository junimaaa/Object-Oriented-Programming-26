import { Position } from "./Position.js";

export class Player {
    constructor(start) {
        this.start = start; 
        this.position = new Position(start.row, start.column);
    }

    moveTo(position) {
        this.position = position;
    }
    
    reset() {
        this.position = new Position(this.start.row, this.start.column);
    }
}