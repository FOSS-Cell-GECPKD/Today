import { useSyncExternalStore } from 'react';

// A value kept in localStorage and shared by every page and tab that uses it.
// `clean` turns what was stored (undefined if nothing was) into a usable value, or throws.
export const createStore = (key, clean) => {
    const listeners = new Set();
    let raw; // the stored text that `state` matches

    const readRaw = () => {
        try {
            return localStorage.getItem(key);
        } catch {
            return null; // the browser blocks storage
        }
    };

    const load = () => {
        raw = readRaw();
        try {
            return { value: clean(raw === null ? undefined : JSON.parse(raw)), saveFailed: false };
        } catch (error) {
            // The next save replaces this text, so keep a copy of it
            console.error(`Could not read ${key}. A copy is kept in ${key}-unreadable.`, error);
            try {
                localStorage.setItem(`${key}-unreadable`, raw);
            } catch {
                // No room for a copy
            }
            return { value: clean(undefined), saveFailed: false };
        }
    };

    let state = load();

    const publish = (next) => {
        state = next;
        listeners.forEach((listener) => listener());
    };

    // Picks up what another tab saved, unless this tab still holds something it could not save
    const refresh = () => {
        if (!state.saveFailed && readRaw() !== raw) publish(load());
    };
    window.addEventListener('storage', refresh);
    window.addEventListener('pageshow', refresh);

    const askBeforeClosing = (e) => e.preventDefault();

    return {
        get: () => state,
        subscribe: (listener) => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        // Takes a function from the latest value to the new one. Returns whether it could be saved.
        update: (change) => {
            refresh();
            const value = change(state.value);
            const text = JSON.stringify(value);
            let saveFailed = false;
            try {
                localStorage.setItem(key, text);
                raw = text;
            } catch {
                saveFailed = true;
            }
            if (saveFailed) window.addEventListener('beforeunload', askBeforeClosing);
            else window.removeEventListener('beforeunload', askBeforeClosing);
            publish({ value, saveFailed });
            return !saveFailed;
        },
    };
};

export const useStore = (store) => useSyncExternalStore(store.subscribe, store.get);
