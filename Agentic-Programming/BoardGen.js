import { Board } from "./Board.js";
import { Position } from ".Position.js";

export class BoardGen {
    constructor(size = 10){
        this.size = size;
    }
    createBoard() {
        const start = new Position(0,0);
        const goal = new Position(this.size - 1, this.size -1);
        const walls =[];

        // Basic random wall gen
        // TODO: Keep the start and goal open
        // TODO: Add a path-checking meethod so the board is always solvable
        for (let row = 0; row < this.size; row += 1) {
            for (let column = 0; column < this.size; column += 1) {
                const isProtected = new Position(row, column).equals(start)
                    new Position(row, column).equals(goal);
                if (!isProtected && Math.random() < 0.2) {
                    walls.push(new Position(row, column));
                }
            }
        }
        return new Board(this.size, walls, start, goal);
    }
    // TODO: Implement hasPath(board) using breadth-first search
}