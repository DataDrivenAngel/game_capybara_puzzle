# Capybara Crossing

A cozy, Japan-inspired sliding-block puzzle game. Help Capybara reach the hot spring by sliding carts along their axes.

## Play online

**[Play Capybara Crossing](https://datadrivenangel.github.io/game_capybara_puzzle/)** (available once GitHub Pages finishes publishing).

### Publish with GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/(root)` folder, then click **Save**.

The root `index.html` is the game entry point. All scripts, styles, and artwork use relative paths, and `.nojekyll` tells GitHub Pages to serve the static files directly. No build command is needed.

## Play locally

Open `index.html` in a modern web browser, or serve the repository locally:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. No package installation or build step is required.

## Features

- 15 levels across five chapters, with 5×5, 6×6, and 7×7 boards.
- Two-, three-, and four-tile carts, progressively more complex puzzles.
- Orange Orchard levels: collect the orange to wear it on Capybara's head and send the goose flying, clearing a blocked cart.
- Animated capybara waddle, pointer and touch dragging, tap-to-slide, and keyboard controls.
- Three-star ratings, optimal-move goals, hints, undo, restart, and browser-local progress.

## Controls

Select a piece, then drag it along its length, tap a highlighted destination, or use the slide buttons. With a piece focused, arrow keys move one tile; Shift + arrow slides as far as possible. The goal is to get Capybara through the gate.

## Project structure

- `index.html` — game interface
- `style.css` — responsive UI and animations
- `game.js` — puzzle layouts, state, collision handling, hints, and scoring
- `assets/` — game illustrations
- `tests/game.test.mjs` — logic regression tests (Node.js)

To run the tests:

```sh
node tests/game.test.mjs
```

The tests solve all 15 levels at their recorded optimal move counts and cover dragging, collision prevention, orange pickup and goose blocking, undo, restart, hints, and scoring. They use a simulated DOM rather than a real browser.

## Notes

Progress is stored locally in the browser. No backend, account, or external API is required.
