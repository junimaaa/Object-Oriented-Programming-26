export class Position {
    constructor(row, column){
        this.row = row;
        this.column = column;
    }
    equals(other){
        return this.row === other.row && this.column === other.column;
    }

    movedBy(rowChange, columnChange){
        return new Position(this.row +rowChange, this. column + columnChange);
    }
}