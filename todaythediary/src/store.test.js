import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { createStore } from './store.js';

let saved;
let full;

beforeEach(() => {
    saved = new Map();
    full = false;
    globalThis.window = new EventTarget();
    Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: {
            getItem: (key) => saved.get(key) ?? null,
            setItem: (key, value) => {
                if (full) throw new Error('full');
                saved.set(key, value);
            },
        },
    });
});

const cleanList = (stored = []) => {
    if (!Array.isArray(stored)) throw new Error('not a list');
    return stored;
};
const add = (item) => (list) => [...list, item];
const closingIsQuestioned = () => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }));

test('starts empty, saves changes and tells subscribers', () => {
    const store = createStore('list', cleanList);
    let calls = 0;
    const stop = store.subscribe(() => { calls += 1; });
    assert.equal(store.update(add('a')), true);
    stop();
    store.update(add('b'));
    assert.equal(calls, 1);
    assert.deepEqual(store.get().value, ['a', 'b']);
    assert.equal(saved.get('list'), '["a","b"]');
});

test('changes build on what another tab saved, even without an event', () => {
    const store = createStore('list', cleanList);
    saved.set('list', '["other tab"]');
    store.update(add('mine'));
    assert.deepEqual(JSON.parse(saved.get('list')), ['other tab', 'mine']);
});

test('shows what another tab saved', () => {
    const store = createStore('list', cleanList);
    saved.set('list', '["other tab"]');
    window.dispatchEvent(new Event('storage'));
    assert.deepEqual(store.get().value, ['other tab']);
});

test('keeps a copy of data it cannot read', (t) => {
    t.mock.method(console, 'error', () => {});
    for (const unreadable of ['["cut o', '{"not":"a list"}']) {
        saved.set('list', unreadable);
        const store = createStore('list', cleanList);
        store.update(add('new'));
        assert.equal(saved.get('list-unreadable'), unreadable);
        assert.equal(saved.get('list'), '["new"]');
    }
});

test('a failed save keeps the change, warns before closing, and recovers', () => {
    const store = createStore('list', cleanList);
    full = true;
    assert.equal(store.update(add('a')), false);
    assert.deepEqual(store.get(), { value: ['a'], saveFailed: true });
    assert.equal(closingIsQuestioned(), true);

    full = false;
    assert.equal(store.update((list) => list), true);
    assert.equal(saved.get('list'), '["a"]');
    assert.equal(closingIsQuestioned(), false);
});
