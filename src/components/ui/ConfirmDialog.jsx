import { Alert } from "./Alert.jsx";
import { Button } from "./Button.jsx";
import { Modal } from "./Modal.jsx";

export function ConfirmDialog ({
    open,
    title,
    description,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    confirmVariant = 'danger',
    loading = false,
    error = '',
    onConfirm,
    onCancel,
}) {
    return (
        <Modal open={open} title={title} onClose={onCancel}>
            <p className="text-sm text-slate-600 mb-4">{description}</p>

            {error && <Alert className="mb-4">{error}</Alert>}

            <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={onCancel} disabled={loading}>
                    {cancelLabel}
                </Button>
                <Button variant={confirmVariant} onClick={onConfirm} loading={loading}>
                    {loading ? 'Procesando...' : confirmLabel}
                </Button>
            </div>
        </Modal>
    );
}