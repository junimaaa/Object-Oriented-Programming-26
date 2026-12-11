export class CollisionManager {
    canMove(board, position) {
        return board.isInside(position) && !board.isWall(position) && !board.isMovableBlock(position);
    }

    canPush(board, firstBlock, rowChange, columnChange) {
        let destination = firstBlock;

        // Treat consecutive blocks as one line. They can move together only
        // when the square beyond the line is open.
        while (board.isMovableBlock(destination)) {
            destination = destination.movedBy(rowChange, columnChange);
        }

        return this.canMove(board, destination);
    }
}
