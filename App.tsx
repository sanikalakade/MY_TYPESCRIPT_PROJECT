import React, { useState, useEffect } from 'react';
import { MediaCoreSDK, MediaItem } from './core';
import { MediaProvider, useMediaSDK, useMediaItems } from './wrappers';
import { HeadlessGrid, HeadlessLightbox, HeadlessReelSwiper } from './ui';

const sdkInstance = new MediaCoreSDK({ apiKey: '563492ad6f9170000100000185e78377855342bc8375e11942702758' });

function AppContent() {
    const sdk = useMediaSDK();
    const [query, setQuery] = useState('');

    // Default search query set to 'nature' so initial page loads items
    const [searchQuery, setSearchQuery] = useState('nature');
    const [page, setPage] = useState(1);

    // Custom hook re-runs whenever searchQuery or page changes
    const { items, loading } = useMediaItems(searchQuery, page);

    const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'reel'>('grid');

    // Automatically trigger page increment on scroll near bottom (Infinite Scroll)
    useEffect(() => {
        const handleScroll = () => {
            if (loading || viewMode !== 'grid') return;

            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const windowHeight = window.innerHeight;
            const totalHeight = document.documentElement.scrollHeight;

            // Triggers when user is within 200px of the bottom of the page
            if (scrollTop + windowHeight >= totalHeight - 200) {
                setPage((prevPage) => prevPage + 1);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [loading, viewMode]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Fall back to default search term if user submits an empty input
        const targetQuery = query.trim() === '' ? 'nature' : query.trim();

        setPage(1);
        setSearchQuery(targetQuery);
    };

    const handleItemClick = (item: MediaItem) => {
        sdk.trackView(item.id);
        setActiveMedia(item);
    };

    return (
        <div
            style={{
                fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                padding: 'clamp(12px, 3.5vw, 28px)',
                maxWidth: '1280px',
                margin: '0 auto',
                boxSizing: 'border-box',
                minHeight: '100vh',
                backgroundColor: '#09090b',
                backgroundAttachment: 'fixed', /* Keeps background pinned */
            }}
        >
            {/* STICKY HEADER & SEARCH CONTAINER */}
            <div
                style={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 20,
                    backgroundColor: '#09090b',
                    paddingTop: '8px',
                    paddingBottom: '16px',
                    marginBottom: '16px',
                }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(22px, 5.5vw, 38px)',
                        margin: '0 0 clamp(16px, 3vw, 24px) 0',
                        textAlign: 'center',
                        color: '#ffffff',
                        fontWeight: 800,
                        letterSpacing: '-0.025em',
                    }}
                >
                    Headless Media Application
                </h1>

                <form
                    onSubmit={handleSearchSubmit}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
                        gap: '12px',
                        width: '100%',
                    }}
                >
                    <input
                        type="text"
                        placeholder="Search media (e.g. cars, ocean, technology)..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{
                            gridColumn: 'span 2',
                            padding: '14px 18px',
                            borderRadius: '10px',
                            border: '1px solid #27272a',
                            backgroundColor: '#18181b',
                            color: '#ffffff',
                            fontSize: 'clamp(14px, 2vw, 16px)',
                            boxSizing: 'border-box',
                            outline: 'none',
                            minWidth: 0,
                        }}
                    />

                    <button
                        type="submit"
                        style={{
                            padding: '14px 20px',
                            borderRadius: '10px',
                            border: 'none',
                            backgroundColor: '#ffffff',
                            color: '#000000',
                            fontWeight: 700,
                            cursor: 'pointer',
                            fontSize: 'clamp(13px, 2vw, 15px)',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Search
                    </button>

                    <button
                        type="button"
                        onClick={() => setViewMode(viewMode === 'grid' ? 'reel' : 'grid')}
                        style={{
                            padding: '14px 20px',
                            borderRadius: '10px',
                            border: '1px solid #3f3f46',
                            backgroundColor: viewMode === 'grid' ? '#27272a' : '#ffffff',
                            color: viewMode === 'grid' ? '#ffffff' : '#000000',
                            fontWeight: 700,
                            cursor: 'pointer',
                            fontSize: 'clamp(13px, 2vw, 15px)',
                            whiteSpace: 'nowrap',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                        }}
                    >
                        {viewMode === 'grid' ? '📱 View Reels' : '🔲 View Grid'}
                    </button>
                </form>
            </div>

            {/* No Results Message */}
            {!loading && items.length === 0 && (
                <p style={{ textAlign: 'center', color: '#a1a1aa', margin: '40px 0', fontSize: '16px' }}>
                    No media found for "{searchQuery}". Try searching for something else like <b>cars</b>, <b>mountains</b>, or <b>city</b>.
                </p>
            )}

            {viewMode === 'grid' ? (
                <HeadlessGrid
                    items={items}
                    onLoadMore={() => !loading && setPage((p) => p + 1)}
                    renderItem={(item) => (
                        <div
                            key={item.id}
                            onClick={() => handleItemClick(item)}
                            style={{
                                cursor: 'pointer',
                                border: '1px solid #27272a',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                backgroundColor: '#18181b',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <div
                                style={{
                                    width: '100%',
                                    aspectRatio: '16/10',
                                    overflow: 'hidden',
                                    backgroundColor: '#09090b',
                                }}
                            >
                                <img
                                    src={item.previewUrl}
                                    alt={item.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block',
                                    }}
                                />
                            </div>
                            <p
                                style={{
                                    padding: '12px 14px',
                                    margin: 0,
                                    fontSize: 'clamp(12px, 1.8vw, 14px)',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    color: '#a1a1aa',
                                    fontWeight: 500,
                                }}
                            >
                                {item.title}
                            </p>
                        </div>
                    )}
                />
            ) : (
                <HeadlessReelSwiper
                    items={items}
                    renderReelItem={(item, isActive) => (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundColor: isActive ? '#000000' : '#18181b',
                                color: '#ffffff',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: 'clamp(16px, 4vw, 32px)',
                                boxSizing: 'border-box',
                            }}
                        >
                            <img
                                src={item.url}
                                alt={item.title}
                                style={{
                                    maxHeight: '75%',
                                    maxWidth: '100%',
                                    objectFit: 'contain',
                                    borderRadius: '10px',
                                }}
                            />
                            <p
                                style={{
                                    marginTop: '16px',
                                    textAlign: 'center',
                                    fontSize: 'clamp(14px, 2.5vw, 18px)',
                                    color: '#e4e4e7',
                                    fontWeight: 500,
                                }}
                            >
                                {item.title}
                            </p>
                        </div>
                    )}
                />
            )}

            {loading && (
                <p style={{ textAlign: 'center', margin: '24px 0', color: '#71717a' }}>
                    Loading more media for "{searchQuery}"...
                </p>
            )}

            <HeadlessLightbox
                isOpen={Boolean(activeMedia)}
                onClose={() => setActiveMedia(null)}
                title={activeMedia?.title}
                mediaUrl={activeMedia?.url}
            />
        </div>
    );
}

export default function App() {
    return (
        <MediaProvider sdk={sdkInstance}>
            <AppContent />
        </MediaProvider>
    );
}