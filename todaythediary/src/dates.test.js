import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatLong, isDay, shiftDay, toKey } from './dates.js';

test('toKey uses the local day, also just before and after midnight', () => {
    assert.equal(toKey(new Date(2026, 0, 5, 0, 0, 1)), '2026-01-05');
    assert.equal(toKey(new Date(2026, 11, 31, 23, 59, 59)), '2026-12-31');
});

test('isDay only accepts days that exist', () => {
    assert.ok(isDay('2024-02-29'));
    for (const key of ['2026-02-29', '2026-02-31', '2026-13-01', '2026-1-1', 'today', '', undefined]) {
        assert.equal(isDay(key), false, String(key));
    }
});

test('shiftDay crosses months, years and leap days', () => {
    assert.equal(shiftDay('2026-01-01', -1), '2025-12-31');
    assert.equal(shiftDay('2024-02-28', 1), '2024-02-29');
    assert.equal(shiftDay('2026-02-28', 1), '2026-03-01');
});

test('shiftDay reaches every day of a year once, also when the clocks change', () => {
    const days = new Set();
    for (let day = '2026-01-01'; day < '2027-01-01'; day = shiftDay(day, 1)) days.add(day);
    assert.equal(days.size, 365);
});

test('formatLong shows the year only when it is another one', () => {
    assert.ok(!formatLong('2026-03-05', '2026-12-24').includes('2026'));
    assert.ok(formatLong('2024-03-05', '2026-12-24').includes('2024'));
});
