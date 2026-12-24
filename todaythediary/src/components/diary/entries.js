// Entries are kept in localStorage as { 'YYYY-MM-DD': { title, text } }
export const STORAGE_KEY = 'today-diary-entries';

// Uses the local date; toISOString() would give the UTC day
export const toKey = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};

export const fromKey = (key) => {
    const [year, month, day] = key.split('-').map(Number);
    return new Date(year, month - 1, day);
};

export const shiftDay = (key, days) => {
    const date = fromKey(key);
    date.setDate(date.getDate() + days);
    return toKey(date);
};

export const formatDate = (key, options) => fromKey(key).toLocaleDateString(undefined, options);

export const loadEntries = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
};

// Returns false when the browser refuses to store (full or blocked)
export const saveEntries = (entries) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        return true;
    } catch {
        return false;
    }
};
