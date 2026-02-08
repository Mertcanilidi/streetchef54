interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    cancelText?: string;
    confirmText?: string;
    confirmDisabled?: boolean;
}

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    cancelText = 'İptal',
    confirmText = 'Sil',
    confirmDisabled = false
}: ConfirmModalProps) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>{title}</h3>
                <p>{message}</p>
                <div className="modal-actions">
                    <button className="secondary" onClick={onClose}>{cancelText}</button>
                    <button
                        className="danger"
                        onClick={onConfirm}
                        disabled={confirmDisabled}
                        style={confirmDisabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
