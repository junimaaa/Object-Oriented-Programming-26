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
            const walls = this.createWallSegments(start, goal);
            board = new Board(this.size, walls, start, goal);
        } while (!this.hasPath(board));

        return board;
    }

    createWallSegments(start, goal) {
        const walls = [];
        const wallKeys = new Set();
        const lineCount = Math.max(1, Math.floor(this.size / 3));
        const maxLength = Math.max(1, Math.ceil(this.size * 0.65));
        const minLength = this.size > 1 ? Math.min(2, maxLength) : 1;

        for (let line = 0; line < lineCount; line += 1) {
            const horizontal = Math.random() < 0.5;
            const length = this.randomInteger(minLength, maxLength);
            const fixedIndex = this.randomInteger(0, this.size - 1);
            const startIndex = this.randomInteger(0, this.size - length);

            for (let offset = 0; offset < length; offset += 1) {
                const row = horizontal ? fixedIndex : startIndex + offset;
                const column = horizontal ? startIndex + offset : fixedIndex;
                const position = new Position(row, column);
                const key = `${row},${column}`;

                if (!position.equals(start) && !position.equals(goal) && !wallKeys.has(key)) {
                    wallKeys.add(key);
                    walls.push(position);
                }
            }
        }

        return walls;
    }

    randomInteger(minimum, maximum) {
        return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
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
