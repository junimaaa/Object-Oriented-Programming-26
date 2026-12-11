export class ControllerInput {
    constructor(game, pauseMenu) {
        this.game = game;
        this.pauseMenu = pauseMenu;
        this.isConnected = false;
    }

    connect() {
        if (this.isConnected) return;

        // Keep the internal pause state in sync with the initial hidden menu.
        this.pauseMenu.close();

        const moves = {
            ArrowUp: [-1, 0], KeyW: [-1, 0], w: [-1, 0],
            ArrowDown: [1, 0], KeyS: [1, 0], s: [1, 0],
            ArrowLeft: [0, -1], KeyA: [0, -1], a: [0, -1],
            ArrowRight: [0, 1], KeyD: [0, 1], d: [0, 1]
        };

        this.handleKeyDown = (event) => {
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
        };

        // The document receives keyboard events regardless of which page
        // element currently has focus.
        document.addEventListener("keydown", this.handleKeyDown);
        this.isConnected = true;
    }

    disconnect() {
        if (!this.isConnected) return;
        document.removeEventListener("keydown", this.handleKeyDown);
        this.isConnected = false;
    }
}
