export class Board{
    constructor(size, walls, start, goal, movableBlocks = []){
        this.size = size;
        this.walls = walls;
        this.start = start;
        this.goal = goal;
        this.movableBlocks = movableBlocks;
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
}
