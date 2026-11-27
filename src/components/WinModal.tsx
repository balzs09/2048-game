import type { BoardSize } from "../types/game";
import { Modal } from "./Modal";

interface WinModalProps {
    isOpen: boolean;
    size: BoardSize;
    score: number;
    bestScore:number;
    onContinue: () => void;
    onNewGame: () => void;
}

/**
 * Győzelmi modál a cél-lapka elérésekor.
 */
export function WinModal({
    isOpen,
    size,
    score,
    bestScore,
    onContinue,
    onNewGame,
}: WinModalProps) {
    const targetLabel = size === 4 ? "2048" : "16384";

    return (
        <Modal isOpen={isOpen} title="Gratulálok, nyertél!">
            <p className="modal-text">
                Elérted a <strong>{targetLabel}</strong>-es lapkát!
            </p>
            <div className="modal-stats">
                <div>
                    <span>Aktuális pontszám</span>
                    <strong>{score}</strong>
                </div>
                <div>
                    <span>Rekord</span>
                    <strong>{bestScore}</strong>
                </div>
            </div>
            <div className="modal-actions">
                <button className="btn btn-primary" onClick={onContinue}>
                    Játék folytatása
                </button>
                <button className="btn btn-secondary" onClick={onNewGame}>
                    Új játék
                </button>
            </div>
        </Modal>
    )
}