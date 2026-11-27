import { useState } from "react";
import { WinModal } from "./components/WinModal";
import { GameOverModal } from "./components/GameOverModal";
import { NewGameModal } from "./components/NewGameModal";

export function App() {
  const [activeModal, setActiveModal] = useState<
    "win" | "gameover" | "newgame" | null
  >(null);

  const closeModal = () => setActiveModal(null);

  return (
    <div
      style={{
        padding: "40px",
        display: "flex",
        gap: "12px",
        justifyContent: "center",
      }}
    >
      <button
        className="btn btn-primary"
        onClick={() => setActiveModal("win")}
      >
        WinModal teszt
      </button>
      <button
        className="btn btn-primary"
        onClick={() => setActiveModal("gameover")}
      >
        GameOverModal teszt
      </button>
      <button
        className="btn btn-secondary"
        onClick={() => setActiveModal("newgame")}
      >
        NewGameModal teszt
      </button>

      <WinModal
        isOpen={activeModal === "win"}
        size={4}
        score={1280}
        bestScore={1456}
        onContinue={closeModal}
        onNewGame={closeModal}
      />

      <GameOverModal
        isOpen={activeModal === "gameover"}
        score={840}
        bestScore={2460}
        onRetry={closeModal}
        onMenu={closeModal}
      />

      <NewGameModal
        isOpen={activeModal === "newgame"}
        onConfirm={closeModal}
        onCancel={closeModal}
      />
    </div>
  );
}

export default App;