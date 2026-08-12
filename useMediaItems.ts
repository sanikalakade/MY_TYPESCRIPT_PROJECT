import { useState, useEffect } from 'react';
import { MediaItem } from '../../core';
import { useMediaSDK } from '../MediaContext';

export function useMediaItems(query: string, page: number) {
    const sdk = useMediaSDK();
    const [items, setItems] = useState<MediaItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const activeQuery = query || 'nature';

        sdk.fetchMedia({ query: activeQuery, page, perPage: 12 })
            .then((data) => {
                if (isMounted) {
                    setItems((prev) => (page === 1 ? data : [...prev, ...data]));
                    setLoading(false);
                }
            })
            .catch((error) => {
                console.error('Error fetching media:', error);
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [sdk, query, page]);

    return { items, loading };
}