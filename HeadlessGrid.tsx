import React from 'react';
import { useGrid } from './useGrid';

export interface HeadlessGridProps<T> {
    items: T[];
    onLoadMore: () => void;
    renderItem: (item: T, index: number) => React.ReactNode;
}

export function HeadlessGrid<T>({ items, onLoadMore, renderItem }: HeadlessGridProps<T>) {
    const { getContainerProps } = useGrid({ onLoadMore });

    return (
        <div
            {...getContainerProps()}
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(150px, 28vw, 260px), 1fr))',
                gap: 'clamp(10px, 2.5vw, 20px)',
                width: '100%',
                boxSizing: 'border-box',
            }}
        >
            {items.map((item, index) => renderItem(item, index))}
        </div>
    );
}