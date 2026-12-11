import { Board } from "./Board.js";
import { Position } from "./Position.js";

export class BoardGen {
    constructor(size = 15) {
        if (!Number.isInteger(size) || size < 9) {
            throw new RangeError("Maze size must be an integer of at least 9.");
        }
        this.size = size;
    }

    createBoard() {
        for (let attempt = 0; attempt < 100; attempt += 1) {
            const start = new Position(1, 1);
            const walls = this.createMazeWalls(start);
            const maze = new Board(this.size, walls, start, start);
            const goalData = this.chooseGoal(maze);

            if (!goalData) continue;

            const blocks = [
                goalData.path[goalData.path.length - 2],
                goalData.path[goalData.path.length - 4]
            ].map((position) => new Position(position.row, position.column));

            return new Board(this.size, walls, start, goalData.goal, blocks);
        }

        throw new Error("Unable to generate a solvable Sokoban maze.");
    }

    createMazeWalls(start) {
        const wallKeys = new Set();
        const lastCell = this.size % 2 === 0 ? this.size - 3 : this.size - 2;

        for (let row = 0; row < this.size; row += 1) {
            for (let column = 0; column < this.size; column += 1) {
                wallKeys.add(`${row},${column}`);
            }
        }

        const removeWall = (row, column) => wallKeys.delete(`${row},${column}`);
        const visited = new Set([`${start.row},${start.column}`]);
        const stack = [start];
        removeWall(start.row, start.column);

        while (stack.length > 0) {
            const current = stack[stack.length - 1];
            const neighbors = this.shuffle([
                new Position(current.row - 2, current.column),
                new Position(current.row + 2, current.column),
                new Position(current.row, current.column - 2),
                new Position(current.row, current.column + 2)
            ].filter((position) => (
                position.row >= 1 && position.row <= lastCell &&
                position.column >= 1 && position.column <= lastCell &&
                !visited.has(`${position.row},${position.column}`)
            )));

            if (neighbors.length === 0) {
                stack.pop();
                continue;
            }

            const next = neighbors[0];
            visited.add(`${next.row},${next.column}`);
            removeWall(next.row, next.column);
            removeWall((current.row + next.row) / 2, (current.column + next.column) / 2);
            stack.push(next);
        }

        return [...wallKeys].map((key) => {
            const [row, column] = key.split(",").map(Number);
            return new Position(row, column);
        });
    }

    chooseGoal(board) {
        const candidates = [];

        for (let row = 1; row < board.size - 1; row += 1) {
            for (let column = 1; column < board.size - 1; column += 1) {
                const candidate = new Position(row, column);
                if (board.isWall(candidate) || candidate.equals(board.start)) continue;

                if (this.openNeighbors(board, candidate).length !== 1) continue;
                const path = this.findPath(board, board.start, candidate);
                if (path.length < 6 || !this.hasStraightEnding(path, 5)) continue;
                candidates.push({ goal: candidate, path });
            }
        }

        if (candidates.length === 0) return null;
        return candidates[this.randomInteger(0, candidates.length - 1)];
    }

    findPath(board, start, goal) {
        const queue = [start];
        const visited = new Set([this.key(start)]);
        const previous = new Map();
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        while (queue.length > 0) {
            const current = queue.shift();
            if (current.equals(goal)) break;

            for (const [rowChange, columnChange] of directions) {
                const next = current.movedBy(rowChange, columnChange);
                const key = this.key(next);
                if (board.isInside(next) && !board.isWall(next) && !visited.has(key)) {
                    visited.add(key);
                    previous.set(key, current);
                    queue.push(next);
                }
            }
        }

        if (!visited.has(this.key(goal))) return [];

        const path = [];
        let current = goal;
        while (current) {
            path.unshift(current);
            current = previous.get(this.key(current));
        }
        return path;
    }

    openNeighbors(board, position) {
        return [[-1, 0], [1, 0], [0, -1], [0, 1]]
            .map(([rowChange, columnChange]) => position.movedBy(rowChange, columnChange))
            .filter((neighbor) => board.isInside(neighbor) && !board.isWall(neighbor));
    }

    hasStraightEnding(path, length) {
        const end = path.length - 1;
        const rowChange = path[end].row - path[end - 1].row;
        const columnChange = path[end].column - path[end - 1].column;

        for (let index = 1; index < length; index += 1) {
            const current = path[end - index];
            const previous = path[end - index - 1];
            if (current.row - previous.row !== rowChange || current.column - previous.column !== columnChange) {
                return false;
            }
        }
        return true;
    }

    shuffle(values) {
        for (let index = values.length - 1; index > 0; index -= 1) {
            const swapIndex = this.randomInteger(0, index);
            [values[index], values[swapIndex]] = [values[swapIndex], values[index]];
        }
        return values;
    }

    randomInteger(minimum, maximum) {
        return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
    }

    key(position) {
        return `${position.row},${position.column}`;
    }

    hasPath(board) {
        return this.findPath(board, board.start, board.goal).length > 0;
    }
}
