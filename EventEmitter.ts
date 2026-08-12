import { SDKEventType, SDKEvent, EventListener } from './types';

export class EventEmitter {
    private listeners: Map<SDKEventType, Set<EventListener>> = new Map();

    subscribe(type: SDKEventType, listener: EventListener): () => void {
        if (!this.listeners.has(type)) {
            this.listeners.set(type, new Set());
        }
        this.listeners.get(type)!.add(listener);
        return () => {
            this.listeners.get(type)?.delete(listener);
        };
    }

    emit(event: SDKEvent): void {
        const handlers = this.listeners.get(event.type);
        if (handlers) {
            handlers.forEach((fn) => fn(event));
        }
    }
}