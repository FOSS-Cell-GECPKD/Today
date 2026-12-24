// Days are written as 'YYYY-MM-DD', which also sorts and compares in date order

// Uses the local date; toISOString() would give the UTC day
export const toKey = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};

// From here on a day is handled in UTC, so clock changes and time zones cannot shift it

export const isDay = (key) => {
    const date = new Date(key);
    return /^\d{4}-\d{2}-\d{2}$/.test(key) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(key);
};

export const shiftDay = (key, days) => {
    const date = new Date(key);
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
};

// Creating a formatter is slow, so each one is made once
const formatter = (options) => {
    const format = new Intl.DateTimeFormat(undefined, { ...options, timeZone: 'UTC' });
    return (key) => format.format(new Date(key));
};
const longDate = formatter({ weekday: 'long', day: 'numeric', month: 'long' });
const longDateWithYear = formatter({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export const formatShort = formatter({ day: 'numeric', month: 'short', year: 'numeric' });
export const formatWithWeekday = formatter({ weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
// Leaves out the year when it is the same as today's
export const formatLong = (key, today = '') =>
    key.slice(0, 4) === today.slice(0, 4) ? longDate(key) : longDateWithYear(key);
