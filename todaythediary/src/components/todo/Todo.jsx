import React, { useEffect, useState } from 'react';
import '../notebook.css';
import './Todo.css';
import Form from './Form';
import TodoList from './TodoList';
import { STORAGE_KEY, loadTodos, nextId, saveTodos } from './todos';

const filters = [
    { id: 'all', label: 'All', empty: 'Nothing to do yet.', test: () => true },
    { id: 'active', label: 'To do', empty: 'All done!', test: (todo) => !todo.completed },
    { id: 'done', label: 'Done', empty: 'Nothing finished yet.', test: (todo) => todo.completed },
];

const Todo = () => {
    const [todos, setTodos] = useState(loadTodos);
    const [filterId, setFilterId] = useState('all');
    const [saveFailed, setSaveFailed] = useState(false);

    // Pick up changes made in another tab
    useEffect(() => {
        const onStorage = (e) => {
            if (e.key === STORAGE_KEY || e.key === null) setTodos(loadTodos());
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const update = (next) => {
        setTodos(next);
        setSaveFailed(!saveTodos(next));
    };

    const addTodo = (text) => {
        update([...todos, { id: nextId(todos), text, completed: false }]);
        // A new task is not done, so make sure it can be seen
        if (filterId === 'done') setFilterId('all');
    };
    const toggleTodo = (id) =>
        update(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
    const deleteTodo = (id) => update(todos.filter((todo) => todo.id !== id));
    const clearDone = () => update(todos.filter((todo) => !todo.completed));

    const filter = filters.find(({ id }) => id === filterId);
    const done = todos.filter((todo) => todo.completed).length;

    let status = todos.length > 0 ? `${done} of ${todos.length} done` : '';
    if (saveFailed) status = 'Could not save. Your browser storage is full or blocked.';

    return (
        <div className="notebook todo">
            <main className="notebook-page">
                <div className="notebook-bar" role="group" aria-label="Show">
                    {filters.map(({ id, label }) => (
                        <button key={id} type="button" aria-pressed={id === filterId} onClick={() => setFilterId(id)}>
                            {label}
                        </button>
                    ))}
                </div>

                <div className="notebook-paper">
                    <h2>To-do List</h2>
                    <Form onAdd={addTodo} />
                    <TodoList
                        todos={todos.filter(filter.test)}
                        emptyText={filter.empty}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                    />
                </div>

                <div className="notebook-bar">
                    <span role="status" className={`notebook-status ${saveFailed ? 'notebook-error' : ''}`}>{status}</span>
                    {done > 0 && <button type="button" className="notebook-danger" onClick={clearDone}>Clear done</button>}
                </div>
            </main>
        </div>
    );
};

export default Todo;
