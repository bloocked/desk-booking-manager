import { useEffect } from "react";

// Dialog overlay: closes on backdrop click or Escape
const Modal = ({ title, onClose, children }) => {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="w-full max-w-md rounded-md bg-white p-5 shadow-lg"
                onClick={(event) => event.stopPropagation()}
            >
                <h2 className="mb-4 text-lg font-semibold">{title}</h2>
                {children}
            </div>
        </div>
    );
};

export default Modal;
