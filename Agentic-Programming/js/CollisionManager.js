export class CollisionManager {
    canMove(board, position) {
        return board.isInside(position) && !board.isWall(position) && !board.isMovableBlock(position);
    }
}
