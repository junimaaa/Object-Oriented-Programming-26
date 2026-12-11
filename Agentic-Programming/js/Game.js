import { BoardGen } from "./BoardGen.js";
import { CollisionManager } from "./CollisionManager.js";
import { MoveCounter } from "./MoveCounter.js";
import { Player } from "./Player.js";

export class Game {
    constructor(renderer, statusElement, moveElement) {
        this.renderer = renderer;
        this.statusElement = statusElement;
        this.moveElement = moveElement;
        this.generator = new BoardGen();
        this.collisionManager = new CollisionManager();
        this.moveCounter = new MoveCounter();
        this.startNewGame();
    }

    startNewGame(statusMessage = "Find the goal."){
        this.board = this.generator.createBoard();
        this.player = new Player(this.board.start);
        this.moveCounter.reset();
        this.isComplete = false;
        this.updateStatus(statusMessage);
    }
    
    move(rowChange, columnChange) {
        if (this.isComplete) return;
        const nextPosition = this.player.position.movedBy(rowChange, columnChange);

        if (this.board.isWall(nextPosition) || !this.board.isInside(nextPosition)) {
            this.updateStatus("That space is blocked.");
            return;
        }

        const block = this.board.getMovableBlock(nextPosition);
        if (block) {
            if (!this.pushBlocks(nextPosition, rowChange, columnChange)) {
                this.updateStatus("There is no room to push that block.");
                return;
            }
        }
        this.player.moveTo(nextPosition);
        this.moveCounter.increase();

        if (this.player.position.equals(this.board.goal) || this.board.isMovableBlock(this.board.goal)) {
            this.handleGoalReached();
        } else {
            this.updateStatus("Keep going.");
        }
    }

    pushBlocks(firstBlock, rowChange, columnChange) {
        const blocks = [];
        let current = firstBlock;

        while (this.board.isMovableBlock(current)) {
            blocks.push(this.board.getMovableBlock(current));
            current = current.movedBy(rowChange, columnChange);
        }

        if (!this.collisionManager.canPush(this.board, firstBlock, rowChange, columnChange)) return false;

        for (let index = blocks.length - 1; index >= 0; index -= 1) {
            blocks[index].row += rowChange;
            blocks[index].column += columnChange;
        }
        return true;
    }

    handleGoalReached() {
        // Start a completely new game so the old player, board, and move
        // count cannot carry over after reaching the goal.
        this.startNewGame("Goal reached! New board loaded.");
    }

    restart() {
        this.player.reset();
        this.moveCounter.reset();
        this.isComplete = false;
        this.updateStatus("Board restarted.");
    }

    updateStatus(message){
        this.statusElement.textContent = message;
        this.moveElement.textContent = this.moveCounter.count;
        this.renderer.draw(this.board, this.player);
    }
}
