import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AiOutlineClose, AiOutlineEdit } from 'react-icons/ai';

const Task = ({ todo, onChange, onDelete }) => {
    const [editing, setEditing] = useState(false);
    const editButton = useRef(null);

    // Leaving the field empty keeps the old text
    const rename = (value) => {
        const text = value.trim();
        if (text && text !== todo.text) onChange(todo.id, { text });
        setEditing(false);
    };

    // After Enter or Esc the keyboard focus goes back to where the editing started
    const finish = (action) => {
        flushSync(action);
        editButton.current?.focus();
    };

    if (editing) {
        return (
            <li className="todo-item">
                <form
                    className="todo-edit"
                    onSubmit={(e) => {
                        e.preventDefault();
                        finish(() => rename(e.target.elements.text.value));
                    }}
                >
                    <input
                        type="text"
                        name="text"
                        aria-label={`New text for ${todo.text}`}
                        defaultValue={todo.text}
                        autoFocus
                        onBlur={(e) => rename(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') finish(() => setEditing(false));
                        }}
                    />
                </form>
            </li>
        );
    }

    return (
        <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <label>
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onChange(todo.id, { completed: !todo.completed })}
                />
                <span>{todo.text}</span>
            </label>
            <button ref={editButton} type="button" aria-label={`Edit ${todo.text}`} onClick={() => setEditing(true)}>
                <AiOutlineEdit aria-hidden="true" />
            </button>
            <button type="button" className="page-danger" aria-label={`Delete ${todo.text}`} onClick={() => onDelete(todo)}>
                <AiOutlineClose aria-hidden="true" />
            </button>
        </li>
    );
};

export default Task;
