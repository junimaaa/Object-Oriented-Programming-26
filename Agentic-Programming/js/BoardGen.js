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
        // Keep the walls in parallel rows. Each row has an opening so that
        // the player can always work their way from one side of the board to
        // the other instead of having to rely on scattered random blocks.
        const gapWidth = this.size >= 6 ? 2 : 1;

        for (let row = 2; row < this.size - 1; row += 3) {
            const firstGap = this.randomInteger(1, this.size - gapWidth - 1);

            for (let column = 1; column < this.size - 1; column += 1) {
                const isOpening = column >= firstGap && column < firstGap + gapWidth;
                if (isOpening) continue;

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
