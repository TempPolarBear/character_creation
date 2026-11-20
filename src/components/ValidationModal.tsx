import {
    useEffect,
    useRef,
} from "react";
import { createPortal } from "react-dom";

type BootstrapModalInstance = {
    show: () => void;
};

type BootstrapModalApi = {
    Modal: {
        getOrCreateInstance: (element: Element) => BootstrapModalInstance;
    };
};

declare global {
    interface Window {
        bootstrap?: BootstrapModalApi;
    }
}

type ValidationModalProps = {
    message: string | null;
    onClose: () => void;
};

function ValidationModal({ message, onClose }: ValidationModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const modalElement = modalRef.current;

        if (!modalElement) {
            return;
        }

        modalElement.addEventListener("hidden.bs.modal", onClose);

        return () => {
            modalElement.removeEventListener("hidden.bs.modal", onClose);
        };
    }, [onClose]);

    useEffect(() => {
        if (!message || !modalRef.current || !window.bootstrap) {
            return;
        }

        window.bootstrap.Modal
            .getOrCreateInstance(modalRef.current)
            .show();
    }, [message]);

    return createPortal(
        <div ref={modalRef} className="modal fade" id="validationModal" tabIndex={-1} aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div className="modal-header bg-dark text-white">
                        <h5 className="modal-title fw-bold">⚠️ Incomplete</h5>
                        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body text-center py-4">
                        <div className="fs-1 mb-3">⚠️</div>
                        <p className="fs-5 mb-0">{message}</p>
                    </div>
                    <div className="modal-footer border-0 justify-content-center pb-4">
                        <button type="button" className="btn btn-dark px-4" data-bs-dismiss="modal">
                            ✓ Got it
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}

export default ValidationModal;
