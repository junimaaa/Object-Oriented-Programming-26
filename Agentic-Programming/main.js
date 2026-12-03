import { CanvasRenderer } from "./CanvasRenderer.js"; 
import { Game } from "./Game.js";
import { ControllerInput } from "./ControllerInput.js";
import { PauseMenu } from "./PauseMenu.js";

const canvas = document.querySelector("#game-canvas");
const statusElement = document.querySelector("#game-status");
const moveElement = document.querySelector("#move-count");
const menuElement = document.querySelector("#pause-menu");

const renderer = new CanvasRenderer(canvas);
const game = new Game(renderer, statusElement, moveElement);
const pauseMenu = new PauseMenu(menuElement);
const controllerInput = new ControllerInput(game, pauseMenu);

// TODO: Connect the input controller after its methods are implemented
ControllerInput.connect();

document.querySelector("#resume-button").addEventListener("click", () => pauseMenu.close());
document.querySelector("#restart-button").addEventListener("click", () => => {
    game.restart();
    pauseMenu.close();
});
document.querySelector("#new-board-button").addEventListener("click", () => {
    game.startNewGame();
    pauseMenu.close();
});