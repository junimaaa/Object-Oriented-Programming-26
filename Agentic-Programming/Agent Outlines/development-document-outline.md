# Development Document Outline

## Purpose

Describe Blockbound as a grid-based puzzle game where the player reaches a goal through randomly generated blocks.

## Inputs and outputs

### Inputs

- WASD or arrow keys for movement
- Escape for the pause menu
- Menu buttons for resume, restart, and new board

### Outputs

- Board drawn on the screen
- Player movement
- Move count
- Status messages
- Victory message

## Failure conditions

- The player cannot move through walls.
- The player cannot leave the board.
- The start and goal cannot be walls.
- Generated boards should eventually be checked for solvability.

## OOP design

Explain the responsibilities listed in `docs/uml.md` and how they demonstrate SRP. Explain that small renderer responsibilities make it possible to replace canvas with Phaser later.

## Agent workflow

Explain how the Developer, Evaluator, and Tester agents will work in sequence. Include the specifications in the `agents` folder.

## Validation

Describe manual movement tests, collision tests, restart tests, menu tests, and solvability tests.

## Future work

- Complete the pause menu.
- Complete the solvability check.
- Add movable blocks or keys and doors.
- Add automated tests.
- Consider a Phaser renderer after the basic version works.
