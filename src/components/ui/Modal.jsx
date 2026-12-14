import { useEffect } from "react";

export function Modal({ open, title, onClose, children }) {
    useEffect(() => {
        if(!open) return
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                onClose();
            }
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onClose]) 

    if(!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-lg border border-slate-200
                p-5"
            >
                <div className="flex items-center justify-between gap-4 mb-4">
                    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar"
                        className="text-slate-400 hover:text-slate-600 px-2 py-1 rounded-lg"
                    >
                        ✕
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}