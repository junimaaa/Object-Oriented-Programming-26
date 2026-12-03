export class ControllerInput {
    constructor(game, pauseMenu) {
        this.game = game;
        this.pauseMenu = pauseMenu;
    }

    connect() {
        const moves = {
            ArrowUp: [-1, 0], w: [-1, 0], W: [-1, 0],
            ArrowDown: [1, 0], s: [1, 0], S: [1, 0],
            ArrowLeft: [0, -1], a: [0, -1], A: [0, -1],
            ArrowRight: [0, 1], d: [0, 1], D: [0, 1]
        };
    
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                this.pauseMenu.toggle();
                return;
            }

            if (this.pauseMenu.isOpen) return;
            const move = moves[event.key];
            if (!move) return;
            event.preventDefault();
            this.game.move(move[0], move[1]);
        });
    }
}