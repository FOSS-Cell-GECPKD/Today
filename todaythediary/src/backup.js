import { cleanEntries, isBlank } from './components/diary/entries.js';
import { cleanTodos, newId } from './components/todo/todos.js';

export const createBackup = (entries, todos) =>
    JSON.stringify({ app: 'today', version: 1, entries, todos }, null, 2);

// Throws when the text is not a backup made by this app
export const readBackup = (text) => {
    const backup = JSON.parse(text);
    if (backup?.app !== 'today') throw new Error('Not a Today backup');
    return { entries: cleanEntries(backup.entries), todos: cleanTodos(backup.todos) };
};

// Restoring only adds what is missing. It never overwrites what is already here.

export const mergeEntries = (current, restored) => {
    const value = { ...current };
    let added = 0;
    let kept = 0; // days that have a different entry here
    for (const [date, entry] of Object.entries(restored)) {
        const mine = current[date];
        if (isBlank(entry)) continue;
        if (isBlank(mine)) {
            value[date] = entry;
            added += 1;
        } else if (mine.title !== entry.title || mine.text !== entry.text) {
            kept += 1;
        }
    }
    return { value, added, kept };
};

export const mergeTodos = (current, restored) => {
    const known = new Set(current.map((todo) => todo.text));
    const value = [...current];
    for (const todo of restored) {
        if (!known.has(todo.text)) value.push({ ...todo, id: newId(value) });
    }
    return { value, added: value.length - current.length };
};
