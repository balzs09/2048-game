import { Modal } from "./Modal";

interface NewGameModalProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

/**
 * Megerősítő modális ablak menet közbeni új játék indításához.
 */
export function NewGameModal({
    isOpen,
    onConfirm,
    onCancel,
}: NewGameModalProps) {
    return (
        <Modal isOpen={isOpen} title="Új játék indítása" onClose={onCancel}>
            <p className="modal-text">
                Biztosan új játékot indítanál? A jelenlegi állásod el fog veszni.
            </p>
            <div className="modal-actions">
                <button className="btn btn-primary" onClick={onConfirm}>
                    Új játék
                </button>
                <button className="btn btn-secondary" onClick={onCancel}>
                    Mégse
                </button>
            </div>
        </Modal>
    )
}