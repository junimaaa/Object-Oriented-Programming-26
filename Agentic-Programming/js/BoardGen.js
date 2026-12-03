import { Board } from "./Board.js";
import { Position } from "./Position.js";

export class BoardGen {
    constructor(size = 10){
        if (!Number.isInteger(size) || size <= 0) {
            throw new RangeError("Board size must be a positive integer.");
        }
        this.size = size;
    }
    createBoard() {
        const start = new Position(0, 0);
        const goal = new Position(this.size - 1, this.size - 1);

        let board;
        do {
            const walls = [];

            for (let row = 0; row < this.size; row += 1) {
                for (let column = 0; column < this.size; column += 1) {
                    const position = new Position(row, column);
                    const isProtected = position.equals(start) || position.equals(goal);
                    if (!isProtected && Math.random() < 0.2) {
                        walls.push(position);
                    }
                }
            }

            board = new Board(this.size, walls, start, goal);
        } while (!this.hasPath(board));

        return board;
    }

    hasPath(board) {
        const queue = [board.start];
        const visited = new Set([`${board.start.row},${board.start.column}`]);
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        while (queue.length > 0) {
            const current = queue.shift();
            if (current.equals(board.goal)) return true;

            for (const [rowChange, columnChange] of directions) {
                const next = current.movedBy(rowChange, columnChange);
                const key = `${next.row},${next.column}`;
                if (board.isInside(next) && !board.isWall(next) && !visited.has(key)) {
                    visited.add(key);
                    queue.push(next);
                }
            }
        }

        return false;
    }
}
