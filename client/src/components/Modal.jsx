 import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

function Modal({ isOpen, onClose, title, children }) {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '1rem'
        }}>
            <div className="card" style={{ width: '100%', maxWidth: '500px', margin: 0, display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '1rem', borderBottom: '1px solid #E5E7EB', paddingBottom: '0.5rem' }}>
                    <h3 className="heading" style={{ fontSize: '1.25rem', marginBottom: 0 }}>{title}</h3>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1rem', color: '#6B7280' }}>
                        <FaTimes />
                    </button>
                </div>
                <div style={{ overflowY: 'auto' }}>
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;
