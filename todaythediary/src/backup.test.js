import assert from 'node:assert/strict';
import { test } from 'node:test';

// The stores read localStorage as soon as they are imported
globalThis.window = new EventTarget();
Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: () => null, setItem: () => {} },
});
const { createBackup, mergeEntries, mergeTodos, readBackup } = await import('./backup.js');
const { putBack } = await import('./components/todo/todos.js');

const entry = (text, title = '') => ({ title, text });
const todo = (id, text, completed = false) => ({ id, text, completed });

test('a backup can be read back unchanged', () => {
    const entries = { '2026-12-24': entry('Snow ❄ and “quotes”\nsecond line', 'Eve') };
    const todos = [todo(1, 'a'), todo(2, 'b', true)];
    assert.deepEqual(readBackup(createBackup(entries, todos)), { entries, todos });
});

test('other files are refused', () => {
    for (const text of ['', 'hello', '[]', 'null', '{"entries":{}}', '{"app":"today","entries":[]}']) {
        assert.throws(() => readBackup(text), undefined, text);
    }
});

test('restoring entries adds missing days and never overwrites', () => {
    const current = { '2026-12-01': entry('mine'), '2026-12-02': entry('same'), '2026-12-03': entry('  ') };
    const restored = {
        '2026-12-01': entry('theirs'),
        '2026-12-02': entry('same'),
        '2026-12-03': entry('fills a blank day'),
        '2026-12-04': entry('new'),
        '2026-12-05': entry(' '),
    };
    assert.deepEqual(mergeEntries(current, restored), {
        value: {
            '2026-12-01': entry('mine'),
            '2026-12-02': entry('same'),
            '2026-12-03': entry('fills a blank day'),
            '2026-12-04': entry('new'),
        },
        added: 2,
        kept: 1,
    });
});

test('restoring tasks skips known ones and gives the others new ids', () => {
    const { value, added } = mergeTodos([todo(1, 'a')], [todo(1, 'b', true), todo(2, 'a'), todo(3, 'c')]);
    assert.equal(added, 2);
    assert.deepEqual(value.map(({ text, completed }) => [text, completed]), [['a', false], ['b', true], ['c', false]]);
    assert.equal(new Set(value.map(({ id }) => id)).size, 3);
});

test('restoring twice adds nothing the second time', () => {
    const entries = { '2026-12-24': entry('x') };
    const once = mergeTodos([], [todo(1, 'a'), todo(2, 'a')]);
    assert.equal(once.added, 2);
    assert.equal(mergeTodos(once.value, [todo(1, 'a'), todo(2, 'a')]).added, 0);
    assert.equal(mergeEntries(mergeEntries({}, entries).value, entries).added, 0);
});

test('undo puts removed tasks back in their old places', () => {
    const all = ['a', 'b', 'c', 'd', 'e'].map((text, i) => todo(i + 1, text));
    const removed = [0, 2, 4].map((index) => ({ index, todo: all[index] }));
    const left = [all[1], all[3]];
    assert.deepEqual(putBack(left, removed), all);
});
