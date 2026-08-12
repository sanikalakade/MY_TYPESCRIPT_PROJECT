import React from 'react';

export interface UseGridOptions {
    onLoadMore: () => void;
    threshold?: number;
}

export function useGrid({ onLoadMore, threshold = 50 }: UseGridOptions) {
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
        if (scrollHeight - scrollTop <= clientHeight + threshold) {
            onLoadMore();
        }
    };

    return {
        getContainerProps: () => ({
            onScroll: handleScroll,
            style: {
                overflowY: 'auto' as const,
                maxHeight: '75vh',
            },
        }),
    };
}