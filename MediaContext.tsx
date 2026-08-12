import React, { createContext, useContext, ReactNode } from 'react';
import { MediaCoreSDK } from '../core';

const MediaContext = createContext<MediaCoreSDK | null>(null);

export const MediaProvider: React.FC<{ sdk: MediaCoreSDK; children: ReactNode }> = ({ sdk, children }) => {
    return <MediaContext.Provider value={sdk}>{children}</MediaContext.Provider>;
};

export function useMediaSDK(): MediaCoreSDK {
    const sdk = useContext(MediaContext);
    if (!sdk) throw new Error('useMediaSDK must be used within a MediaProvider');
    return sdk;
}