import React from 'react';
import Task from './Task';

const TodoList = ({ ref, todos, emptyText, onChange, onDelete }) => (
    <ul className="todo-list" ref={ref}>
        {todos.length === 0 && <li className="todo-empty">{emptyText}</li>}
        {todos.map((todo) => (
            <Task key={todo.id} todo={todo} onChange={onChange} onDelete={onDelete} />
        ))}
    </ul>
);

export default TodoList;
