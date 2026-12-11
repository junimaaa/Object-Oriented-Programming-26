export class ControllerInput {
    constructor(game, pauseMenu) {
        this.game = game;
        this.pauseMenu = pauseMenu;
    }

    connect() {
        const moves = {
            ArrowUp: [-1, 0], KeyW: [-1, 0], w: [-1, 0],
            ArrowDown: [1, 0], KeyS: [1, 0], s: [1, 0],
            ArrowLeft: [0, -1], KeyA: [0, -1], a: [0, -1],
            ArrowRight: [0, 1], KeyD: [0, 1], d: [0, 1]
        };

        window.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                this.pauseMenu.toggle();
                return;
            }

            if (this.pauseMenu.isOpen) return;
            const move = moves[event.code] || moves[event.key] || moves[event.key?.toLowerCase()];
            if (!move) return;
            event.preventDefault();
            this.game.move(move[0], move[1]);
        });
    }
}
