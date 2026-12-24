import React from 'react';
import { RiDeleteBack2Fill } from 'react-icons/ri';

const Task = ({ todo, onToggle, onDelete }) => (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <label>
            <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
            <span>{todo.text}</span>
        </label>
        <button type="button" className="notebook-danger" aria-label={`Delete ${todo.text}`} onClick={() => onDelete(todo.id)}>
            <RiDeleteBack2Fill aria-hidden="true" />
        </button>
    </li>
);

export default Task;
