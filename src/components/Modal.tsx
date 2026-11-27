import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Modal.css" ;

interface ModalProps {
    isOpen: boolean;
    title: string;
    onClose?: () => void;
    children: ReactNode;
}

/**
 * Újrahasznosítható modális párbeszédablak.
 */
export function Modal ({ isOpen, title, onClose, children}: ModalProps) {
    useEffect(() => {
        if(!isOpen || !onClose) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if(event.key === "Escape") {
                onClose();
            }
        }
        window.addEventListener("keydown",handleKeyDown);
        return () => window.removeEventListener("keydown",handleKeyDown);
    }, [isOpen, onClose]);

    if(!isOpen) return null;

    return createPortal(
        <div
          className="modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 id="modal-title" className="modal-title">
                {title}
            </h2>
            <div className="modal-body">
                {children}
            </div>
          </div>
        </div>,
        document.body
    );
}