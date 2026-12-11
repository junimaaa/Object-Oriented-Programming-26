import { Position } from "./Position.js";

export class Board{
    constructor(size, walls, start, goal, movableBlocks = []){
        this.size = size;
        this.walls = walls;
        this.start = start;
        this.goal = goal;
        this.movableBlocks = movableBlocks.map((block) => new Position(block.row, block.column));

        const occupied = new Set();
        for (const block of this.movableBlocks) {
            const key = `${block.row},${block.column}`;
            if (
                block.equals(this.start) ||
                block.equals(this.goal) ||
                this.isWall(block) ||
                occupied.has(key)
            ) {
                throw new RangeError("Movable blocks cannot overlap the player, goal, walls, or each other.");
            }
            occupied.add(key);
        }
    }
    
    isInside(position){
        return position.row >= 0 && position.row < this.size &&
            position.column >= 0 && position.column < this.size;
    }

    isWall(position){
        return this.walls.some((wall) => wall.equals(position));
    }

    isMovableBlock(position){
        return this.movableBlocks.some((block) => block.equals(position));
    }

    getMovableBlock(position) {
        return this.movableBlocks.find((block) => block.equals(position)) ?? null;
    }
}
