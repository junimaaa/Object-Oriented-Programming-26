import { Board } from "./Board.js";
import { Position } from "./Position.js";

export class BoardGen {
    constructor(size = 11) {
        if (!Number.isInteger(size) || size < 11) {
            throw new RangeError("Arena size must be an integer of at least 11.");
        }
        this.size = size;
    }

    createBoard() {
        const start = new Position(1, 1);
        const goal = new Position(this.size - 4, this.size - 4);

        for (let attempt = 0; attempt < 100; attempt += 1) {
            const walls = this.createWalls(start, goal);
            const movableBlocks = this.createMovableBlocks(walls, start, goal);
            const board = new Board(this.size, walls, start, goal, movableBlocks);
            const pushStart = new Position(goal.row, goal.column - 4);

            // The player must be able to reach the space behind the horizontal
            // goal block. This keeps every generated board playable.
            if (this.findPath(board, start, pushStart, true)) return board;
        }

        throw new Error("Unable to generate a playable arena.");
    }

    createWalls(start, goal) {
        const walls = [];
        const wallKeys = new Set();
        const addWall = (row, column) => {
            const key = `${row},${column}`;
            if (row >= 0 && row < this.size && column >= 0 && column < this.size) {
                wallKeys.add(key);
            }
        };

        // Keep the room contained by sealing its outer boundary.
        for (let index = 0; index < this.size; index += 1) {
            addWall(0, index);
            addWall(this.size - 1, index);
            addWall(index, 0);
            addWall(index, this.size - 1);
        }

        // Build a narrow goal lane. The walls above and below it prevent the
        // player from walking around the blocks, while the cap lets a block
        // pass over the goal without making the block itself the win trigger.
        for (let column = goal.column - 4; column <= goal.column + 2; column += 1) {
            addWall(goal.row - 1, column);
            addWall(goal.row + 1, column);
        }
        addWall(goal.row, goal.column + 3);

        const reserved = (row, column) => (
            row >= goal.row - 1 && row <= goal.row + 1 &&
            column >= goal.column - 4 && column <= goal.column + 3
        );

        // Add short, separated wall segments so the arena has structure while
        // remaining an open room rather than a one-cell-wide maze.
        const segmentCount = Math.max(1, Math.floor(this.size / 5));
        for (let segment = 0; segment < segmentCount; segment += 1) {
            const horizontal = Math.random() < 0.5;
            const length = this.randomInteger(2, 3);
            const row = this.randomInteger(2, this.size - 4);
            const column = this.randomInteger(2, this.size - 4);
            const cells = [];
            let valid = true;

            for (let offset = 0; offset < length; offset += 1) {
                const wallRow = horizontal ? row : row + offset;
                const wallColumn = horizontal ? column + offset : column;
                if (
                    wallRow >= this.size - 1 || wallColumn >= this.size - 1 ||
                    reserved(wallRow, wallColumn) ||
                    (wallRow === start.row && wallColumn === start.column)
                ) {
                    valid = false;
                    break;
                }
                cells.push([wallRow, wallColumn]);
            }

            if (valid) cells.forEach(([wallRow, wallColumn]) => addWall(wallRow, wallColumn));
        }

        wallKeys.forEach((key) => {
            const [row, column] = key.split(",").map(Number);
            walls.push(new Position(row, column));
        });
        return walls;
    }

    createMovableBlocks(walls, start, goal) {
        const blocks = [
            new Position(goal.row, goal.column - 1),
            new Position(goal.row, goal.column - 3)
        ];
        const wallKeys = new Set(walls.map((wall) => `${wall.row},${wall.column}`));

        for (let attempt = 0; attempt < 600 && blocks.length < 8; attempt += 1) {
            const candidate = new Position(
                this.randomInteger(2, this.size - 3),
                this.randomInteger(2, this.size - 3)
            );
            if (
                !wallKeys.has(`${candidate.row},${candidate.column}`) &&
                !candidate.equals(start) &&
                !candidate.equals(goal) &&
                !blocks.some((block) => block.equals(candidate)) &&
                !(candidate.row === goal.row && candidate.column >= goal.column - 4 && candidate.column <= goal.column + 2) &&
                this.hasOpenSpaceAround(candidate, wallKeys)
            ) {
                blocks.push(candidate);
            }
        }

        return blocks;
    }

    hasOpenSpaceAround(position, wallKeys) {
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        return directions.filter(([rowChange, columnChange]) => {
            const row = position.row + rowChange;
            const column = position.column + columnChange;
            return !wallKeys.has(`${row},${column}`);
        }).length >= 2;
    }

    findPath(board, start, goal, avoidBlocks = false) {
        const queue = [start];
        const visited = new Set([this.key(start)]);
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        while (queue.length > 0) {
            const current = queue.shift();
            if (current.equals(goal)) return true;

            for (const [rowChange, columnChange] of directions) {
                const next = current.movedBy(rowChange, columnChange);
                const key = this.key(next);
                if (
                    board.isInside(next) &&
                    !board.isWall(next) &&
                    (!avoidBlocks || !board.isMovableBlock(next)) &&
                    !visited.has(key)
                ) {
                    visited.add(key);
                    queue.push(next);
                }
            }
        }

        return false;
    }

    key(position) {
        return `${position.row},${position.column}`;
    }

    hasPath(board) {
        return this.findPath(board, board.start, board.goal);
    }

    randomInteger(minimum, maximum) {
        return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
    }
}
