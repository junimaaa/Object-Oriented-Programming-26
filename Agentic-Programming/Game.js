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

    startNewGame(){
        this.board = this.generator.createBoard();
        this.player = new Player(this.board.start);
        this.moveCounter.reset();
        this.isComplete = false;
        this.updateStatus("Find the goal.");
    }
    
    move(rowChange, columnChange) {
        if (this.isComplete) return;
        const nextPosition = this.player.position.movedBy(rowChange, columnChange);

        if(!this.collisionManager.canMove(this.board, nextPosition)) {
            this.updateStatus("That space is blocked.");
            return;
        }
        this.player.moveTo(nextPosition);
        this.moveCounter.increase();

        if (this.player.position.equals(this.board.goal)) {
            this.isComplete = true;
            this.updateStatus("You reached the goal!");
        } else{
            this.updateStatus("Keep going.");
        }
    }

    restart() {
        this.player.reset();
        this.moveCounter.reset();
        this.isComplete = false;
        this.updateStatus("Board restarted.");
    }

    updateStatus(message){
        this.statusElement.textContent = message;
        this.moveElement.textConctent = this.moveCounter.count;
        this.renderer.draw(this.board, this.player);
    }
}
