export class CanvasRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas.getContext("2d");
    }
    draw(board, player){
        if (!board || !player) return;
        const cellSize = this.canvas.width / board.size;
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let row = 0; row < board.size; row += 1){
            for (let column = 0; column < board.size; column += 1){
                this.context.fillStyle = "#233452";
                this.context.fillRect (column * cellSize + 2, row * cellSize + 2, cellSize - 4, cellSize - 4)
            }
        }

        for(const wall of board.walls) this.drawCell(wall, cellSize, "#536a92")
        this.drawCell(board.goal, cellSize, "#79d9c0");
        for(const block of board.movableBlocks ?? []) this.drawCell(block, cellSize, "#e8754f")
        this.drawCell(player.position, cellSize, "#ffbd69");
    }

    drawCell(position, cellSize, color){
        this.context.fillStyle = color;
        this.context.fillRect(
            position.column * cellSize + 7,
            position.row * cellSize + 7,
            cellSize - 14,
            cellSize -14
        );
    }
}
