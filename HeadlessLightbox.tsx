import React, { useEffect } from 'react';

export interface HeadlessLightboxProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    mediaUrl?: string;
}

export function HeadlessLightbox({ isOpen, onClose, title, mediaUrl }: HeadlessLightboxProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                padding: '16px',
                boxSizing: 'border-box',
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: '#18181b',
                    border: '1px solid #27272a',
                    padding: 'clamp(16px, 4vw, 24px)',
                    borderRadius: '12px',
                    width: '100%',
                    maxWidth: '750px',
                    maxHeight: '90vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                }}
            >
                <h3
                    style={{
                        margin: '0 0 16px 0',
                        color: '#ffffff',
                        fontSize: 'clamp(16px, 3.5vw, 22px)',
                        textAlign: 'center',
                        width: '100%',
                        wordBreak: 'break-word',
                        fontWeight: 600,
                    }}
                >
                    {title || 'Media Details'}
                </h3>

                {mediaUrl && (
                    <img
                        src={mediaUrl}
                        alt={title}
                        style={{
                            width: '100%',
                            maxHeight: '60vh',
                            objectFit: 'contain',
                            borderRadius: '8px',
                            backgroundColor: '#000000',
                        }}
                    />
                )}

                <div style={{ marginTop: '20px', width: '100%', textAlign: 'center' }}>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: '#ffffff',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: 'clamp(13px, 2vw, 15px)',
                            width: '100%',
                            maxWidth: '220px',
                        }}
                    >
                        Close (ESC)
                    </button>
                </div>
            </div>
        </div>
    );
}