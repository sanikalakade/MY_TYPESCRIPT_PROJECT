import { EventEmitter } from './EventEmitter';
import { FetchOptions, MediaItem } from './types';

export class MediaCoreSDK {
    private apiKey: string;
    public events: EventEmitter;
    private cache: Map<string, MediaItem[]> = new Map();

    constructor(config: { apiKey: string }) {
        this.apiKey = config.apiKey;
        this.events = new EventEmitter();

        this.events.subscribe('view', (e) => console.log('[SDK View Log]:', e));
        this.events.subscribe('download', (e) => console.log('[SDK Download Log]:', e));
    }

    async fetchMedia(options: FetchOptions = {}): Promise<MediaItem[]> {
        const { query = '', page = 1, perPage = 12 } = options;
        const cacheKey = `${query}_${page}_${perPage}`;

        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey)!;
        }

        const endpoint = query
            ? `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`
            : `https://api.pexels.com/v1/curated?page=${page}&per_page=${perPage}`;

        try {
            const res = await fetch(endpoint, {
                headers: { Authorization: this.apiKey },
            });
            if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
            const data = await res.json();

            const items: MediaItem[] = (data.photos || []).map((p: any) => ({
                id: String(p.id),
                type: 'image',
                url: p.src.large,
                previewUrl: p.src.medium,
                title: p.alt || 'Pexels Image',
                width: p.width,
                height: p.height,
            }));

            this.cache.set(cacheKey, items);
            return items;
        } catch (err) {
            console.error('Fetch error:', err);
            return [];
        }
    }

    trackView(itemId: string) {
        this.events.emit({ type: 'view', itemId, timestamp: Date.now() });
    }

    trackDownload(itemId: string) {
        this.events.emit({ type: 'download', itemId, timestamp: Date.now() });
    }
}