import React, { useRef, useState } from 'react';
import { createBackup, mergeEntries, mergeTodos, readBackup } from '../../backup';
import { toKey } from '../../dates';
import { entriesStore } from '../diary/entries';
import { todosStore } from '../todo/todos';

const count = (number, one, many) => `${number} ${number === 1 ? one : many}`;

// Merges restored data into a store and passes on what the merge function reports
const mergeInto = (store, merge, restored) => {
    let result;
    const saved = store.update((current) => {
        result = merge(current, restored);
        return result.value;
    });
    return { ...result, saved };
};

const Backup = () => {
    const file = useRef(null);
    const [message, setMessage] = useState('');

    const download = () => {
        const text = createBackup(entriesStore.get().value, todosStore.get().value);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
        link.download = `today-backup-${toKey(new Date())}.json`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
        setMessage('');
    };

    const restore = async (e) => {
        const input = e.target;
        const [picked] = input.files;
        if (!picked) return;
        let backup;
        try {
            backup = readBackup(await picked.text());
        } catch {
            setMessage('That file is not a Today backup.');
            return;
        } finally {
            input.value = ''; // so the same file can be picked again
        }
        const entries = mergeInto(entriesStore, mergeEntries, backup.entries);
        const todos = mergeInto(todosStore, mergeTodos, backup.todos);
        if (!entries.saved || !todos.saved) {
            setMessage('The backup could not be saved. Your browser storage is full or blocked.');
            return;
        }
        const added = `Added ${count(entries.added, 'entry', 'entries')} and ${count(todos.added, 'task', 'tasks')}.`;
        const kept = `${count(entries.kept, 'day', 'days')} already had a different entry, which was kept.`;
        setMessage(entries.kept > 0 ? `${added} ${kept}` : added);
    };

    return (
        <section className="backup" aria-label="Backup">
            <p>Everything you write is stored only in this browser.</p>
            <button type="button" onClick={download}>Download backup</button>
            <button type="button" onClick={() => file.current.click()}>Restore backup</button>
            <input ref={file} type="file" accept=".json,application/json" aria-label="Backup file" hidden onChange={restore} />
            <p role="status">{message}</p>
        </section>
    );
};

export default Backup;
