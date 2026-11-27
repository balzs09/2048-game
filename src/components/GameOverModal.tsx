import { Modal } from "./Modal";

interface GameOverModalProps {
    isOpen: boolean;
    score: number;
    bestScore: number,
    onRetry: () => void;
    onMenu: () => void;
}

/**
 * Játék vége modális ablak a végső pontszámmal és rekorddal. Akkor jelenik meg, mikor nincs több lépés a játékban.
 */
export function GameOverModal({
    isOpen,
    score,
    bestScore,
    onRetry,
    onMenu,
}: GameOverModalProps) {
    return (
        <Modal isOpen={isOpen} title="Vége a játéknak!" >
            <p className="modal-text">
                Nincs több lehetséges lépés a táblán.
            </p>
            <div className="modal-stats">
                <div>
                    <span>Végső pontszám</span>
                    <strong>{score}</strong>
                </div>
                <div>
                    <span>Rekord</span>
                    <strong>{bestScore}</strong>
                </div>
            </div>
            <div className="modal-actions">
                <button className="btn btn-primary" onClick={onRetry}>
                    Új játék
                </button>
                <button className="btn btn-secondary" onClick={onMenu}>
                    Főmenü
                </button>
            </div>
        </Modal>
    )
}