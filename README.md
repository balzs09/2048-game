# 2048 Game

A responsive web-based implementation of **2048** built with **React** and **TypeScript**. Alongside the classic 4x4 board, it includes an extended 8x8 mode, synthesized sound effects via the Web Audio API, and clean state management through custom React hooks.

![Gameplay Screenshot](gameplay.png)

## Features

* **Two Game Modes:**
  * **4x4 Mode (Classic):** Standard grid size with a target tile of **2048**.
  * **8x8 Mode (Extended):** Larger board with a target tile of **16384**.
* **Web Audio API Sound System:** Built-in `SoundContext` providing toggleable audio feedback for tile merges and game events without external audio assets.
* **Custom React Hooks:** Game logic, keyboard/input handling, and board state are separated from UI components for readability and maintainability.
* **Portal Modals:** Win, game-over, and menu overlays rendered cleanly outside the main DOM hierarchy using React Portals.
* **Responsive Design:** Adapts across desktop and mobile screen sizes.

## Tech Stack

* **Frontend:** React, TypeScript
* **Audio:** Web Audio API
* **Styling:** CSS
* **Build Tool:** Vite

## Getting Started

### Prerequisites
* **Node.js** (v18+ recommended)
* **npm**

### Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/balzs09/2048-game.git
   ```
2. Navigate into the project directory:
   ```bash
   cd 2048-game
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
