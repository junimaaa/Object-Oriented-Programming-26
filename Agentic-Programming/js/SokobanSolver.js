export class SokobanSolver {
    constructor(board) {
        this.board = board;
        this.directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    }

    canSolve(maxStates = 50000) {
        const start = {
            player: this.board.start,
            blocks: this.board.movableBlocks.map((block) => ({ row: block.row, column: block.column }))
        };
        const queue = [start];
        const visited = new Set([this.stateKey(start)]);
        let processed = 0;

        while (queue.length > 0 && processed < maxStates) {
            const state = queue.shift();
            processed += 1;

            for (const [rowChange, columnChange] of this.directions) {
                const nextPlayer = this.move(state.player, rowChange, columnChange);
                if (!this.board.isInside(nextPlayer) || this.board.isWall(nextPlayer)) continue;

                const blockIndex = state.blocks.findIndex((block) => this.samePosition(block, nextPlayer));
                let nextBlocks = state.blocks;

                if (blockIndex >= 0) {
                    const nextBlock = this.move(nextPlayer, rowChange, columnChange);
                    if (!this.isOpen(nextBlock, state.blocks, blockIndex)) continue;

                    nextBlocks = state.blocks.map((block, index) => (
                        index === blockIndex ? nextBlock : { row: block.row, column: block.column }
                    ));
                }

                const nextState = { player: nextPlayer, blocks: nextBlocks };
                if (this.samePosition(nextPlayer, this.board.goal)) return true;

                const key = this.stateKey(nextState);
                if (!visited.has(key)) {
                    visited.add(key);
                    queue.push(nextState);
                }
            }
        }

        return false;
    }

    isOpen(position, blocks, movingBlockIndex = -1) {
        if (!this.board.isInside(position) || this.board.isWall(position)) return false;
        return !blocks.some((block, index) => index !== movingBlockIndex && this.samePosition(block, position));
    }

    move(position, rowChange, columnChange) {
        return { row: position.row + rowChange, column: position.column + columnChange };
    }

    samePosition(first, second) {
        return first.row === second.row && first.column === second.column;
    }

    stateKey(state) {
        const blocks = [...state.blocks]
            .sort((first, second) => first.row - second.row || first.column - second.column)
            .map((block) => `${block.row},${block.column}`)
            .join(";");
        return `${state.player.row},${state.player.column}|${blocks}`;
    }
}
