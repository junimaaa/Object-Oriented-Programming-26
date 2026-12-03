export class Board{
    constructor(size, walls, start, goal){
        this.size = size;
        this.walls = walls;
        this.start = start;
        this.goal = goal;
    }
    
    isInside(position){
        return position.row >= 0 && position.row < this.size &&
            position.column >= 0 && position.column < this.size;
    }

    isWall(position){
        return this.wallls.some((wall) => wall.equals(position));
    }
}
