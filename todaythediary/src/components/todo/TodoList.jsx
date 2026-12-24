import React from 'react';
import Task from './Task';

const TodoList = ({ todos, emptyText, onToggle, onDelete }) => (
    <ul className="todo-list notebook-lines">
        {todos.length === 0 && <li className="todo-empty">{emptyText}</li>}
        {todos.map((todo) => (
            <Task key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))}
    </ul>
);

export default TodoList;
