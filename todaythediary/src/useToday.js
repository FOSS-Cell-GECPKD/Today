import { useSyncExternalStore } from 'react';
import { toKey } from './dates';

// Calls `check` every minute and when the tab is shown again, because timers stop while a computer sleeps
export const watchClock = (check) => {
    const timer = setInterval(check, 60 * 1000);
    document.addEventListener('visibilitychange', check);
    return () => {
        clearInterval(timer);
        document.removeEventListener('visibilitychange', check);
    };
};

// The current day, which stays right while the app is left open
export const useToday = () => useSyncExternalStore(watchClock, () => toKey(new Date()));
