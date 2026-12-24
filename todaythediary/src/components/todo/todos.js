import { createStore } from '../../store.js';

// To-dos are kept as [{ id, text, completed }]
export const cleanTodos = (stored = []) => {
    if (!Array.isArray(stored)) throw new Error('Not a list of to-dos');
    return stored
        .filter((todo) => typeof todo?.text === 'string' && Number.isInteger(todo.id))
        .map(({ id, text, completed }) => ({ id, text, completed: Boolean(completed) }));
};

// Based on the time, so the id of a deleted task is never used again
export const newId = (todos) => Math.max(Date.now(), ...todos.map((todo) => todo.id + 1));

// Puts removed tasks, as [{ index, todo }], back where they were
export const putBack = (todos, removed) => {
    const result = [...todos];
    removed.forEach(({ index, todo }) => result.splice(index, 0, todo));
    return result;
};

export const todosStore = createStore('today-todos', cleanTodos);
