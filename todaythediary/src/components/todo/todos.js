// To-dos are kept in localStorage as [{ id, text, completed }]
export const STORAGE_KEY = 'today-todos';

export const loadTodos = () => {
    try {
        const todos = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(todos) ? todos : [];
    } catch {
        return [];
    }
};

// Returns false when the browser refuses to store (full or blocked)
export const saveTodos = (todos) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        return true;
    } catch {
        return false;
    }
};

export const nextId = (todos) => Math.max(0, ...todos.map((todo) => todo.id)) + 1;
