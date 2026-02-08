import { useToastStore } from '../store/useToastStore';

export default function Toast() {
    const { message, type, isOpen, hideToast } = useToastStore();

    if (!isOpen || !message) return null;

    const typeStyles: Record<string, { bg: string; icon: string }> = {
        success: { bg: '#059669', icon: '✓' },
        error: { bg: '#dc2626', icon: '✕' },
        warning: { bg: '#d97706', icon: '⚠' }
    };

    const style = typeStyles[type] || typeStyles.success;

    return (
        <div
            className="toast-container"
            style={{
                position: 'fixed',
                bottom: '1.5rem',
                right: '1.5rem',
                background: style.bg,
                color: 'white',
                padding: '1rem 1.5rem',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontWeight: 500,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                zIndex: 9999,
                animation: 'slideIn 0.3s ease',
                maxWidth: '400px'
            }}
        >
            <span style={{ fontSize: '1.25rem' }}>{style.icon}</span>
            <span style={{ flex: 1 }}>{message}</span>
            <button
                onClick={hideToast}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '0.25rem',
                    fontSize: '1.25rem',
                    lineHeight: 1,
                    opacity: 0.8
                }}
            >
                ×
            </button>
        </div>
    );
}
