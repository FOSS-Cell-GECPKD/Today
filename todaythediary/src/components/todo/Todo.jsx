import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import '../page.css';
import './Todo.css';
import { useStore } from '../../store';
import PageStatus from '../PageStatus';
import Form from './Form';
import TodoList from './TodoList';
import { newId, putBack, todosStore } from './todos';

const filters = [
    { id: 'all', label: 'All', empty: '', test: () => true },
    { id: 'active', label: 'To do', empty: 'All done!', test: (todo) => !todo.completed },
    { id: 'done', label: 'Done', empty: 'Nothing finished yet.', test: (todo) => todo.completed },
];

const Todo = () => {
    const { value: todos, saveFailed } = useStore(todosStore);
    const [filterId, setFilterId] = useState('all');
    const [undo, setUndo] = useState(null);
    const list = useRef(null);

    useEffect(() => {
        document.title = 'To-do · Today';
    }, []);

    const update = (change) => {
        setUndo(null);
        todosStore.update(change);
    };

    const addTodo = (text) => {
        flushSync(() => {
            update((latest) => [...latest, { id: newId(latest), text, completed: false }]);
            // A new task is not done, so make sure it can be seen
            if (filterId === 'done') setFilterId('all');
        });
        list.current.lastElementChild.scrollIntoView({ block: 'nearest' });
    };

    const changeTodo = (id, changes) =>
        update((latest) => latest.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)));

    const removeTodos = (test, message) => {
        const removed = todos.map((todo, index) => ({ index, todo })).filter(({ todo }) => test(todo));
        update((latest) => latest.filter((todo) => !test(todo)));
        setUndo({ message, restore: () => update((latest) => putBack(latest, removed)) });
    };

    const filter = filters.find(({ id }) => id === filterId);
    const done = todos.filter((todo) => todo.completed).length;

    return (
        <div className="page todo">
            <main className="page-main">
                <div className="page-bar">
                    <h1>To-do</h1>
                    <div className="todo-filters" role="group" aria-label="Show">
                        {filters.map(({ id, label }) => (
                            <button key={id} type="button" aria-pressed={id === filterId} onClick={() => setFilterId(id)}>
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <Form onAdd={addTodo} />
                <TodoList
                    ref={list}
                    todos={todos.filter(filter.test)}
                    emptyText={todos.length === 0 ? 'Nothing to do yet.' : filter.empty}
                    onChange={changeTodo}
                    onDelete={(todo) => removeTodos(({ id }) => id === todo.id, `Deleted “${todo.text}”.`)}
                />

                <div className="page-bar">
                    <PageStatus saveFailed={saveFailed} undo={undo}>
                        {todos.length > 0 && `${done} of ${todos.length} done`}
                    </PageStatus>
                    {done > 0 && (
                        <button
                            type="button"
                            className="page-danger"
                            onClick={() =>
                                removeTodos(
                                    (todo) => todo.completed,
                                    `Cleared ${done} finished ${done === 1 ? 'task' : 'tasks'}.`
                                )
                            }
                        >
                            Clear done
                        </button>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Todo;
