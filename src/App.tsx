import { useState } from 'react';
import type { BoardSize } from './types/game';
import { createInitialTiles } from './utils/boardLogic';
import { GameBoard } from './components/GameBoard';

export function App() {
  const [size, setSize] = useState<BoardSize>(4);
  const [tiles, setTiles] = useState(() => createInitialTiles(4));

  const handleSizeChange = (newSize: BoardSize) => {
    setSize(newSize);
    setTiles(createInitialTiles(newSize));
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => handleSizeChange(4)}>4×4</button>
        <button onClick={() => handleSizeChange(8)}>8×8</button>
      </div>
      <GameBoard tiles={tiles} size={size} />
    </main>
  );
}

export default App;