import { isDay } from '../../dates.js';
import { createStore } from '../../store.js';

const asText = (value) => (typeof value === 'string' ? value : '');

// Entries are kept as { 'YYYY-MM-DD': { title, text } }
export const cleanEntries = (stored = {}) => {
    if (stored === null || typeof stored !== 'object' || Array.isArray(stored)) throw new Error('Not diary entries');
    return Object.fromEntries(
        Object.entries(stored)
            .filter(([date, entry]) => isDay(date) && entry !== null && typeof entry === 'object')
            .map(([date, entry]) => [date, { ...entry, title: asText(entry.title), text: asText(entry.text) }])
    );
};

// A day without an entry, or with only spaces
export const isBlank = (entry) => !entry?.title.trim() && !entry?.text.trim();

export const entriesStore = createStore('today-diary-entries', cleanEntries);
