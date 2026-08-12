export interface MediaItem {
    id: string;
    type: 'image' | 'video';
    url: string;
    previewUrl: string;
    title: string;
    width: number;
    height: number;
}

export interface FetchOptions {
    query?: string;
    page?: number;
    perPage?: number;
}

export type SDKEventType = 'download' | 'view';

export interface SDKEvent {
    type: SDKEventType;
    itemId: string;
    timestamp: number;
    metadata?: Record<string, unknown>;
}

export type EventListener = (event: SDKEvent) => void;