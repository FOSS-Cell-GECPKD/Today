import React, { useState } from 'react';

const Form = ({ onAdd }) => {
    const [inputText, setInputText] = useState('');
    const text = inputText.trim();

    const submitTodoHandler = (e) => {
        e.preventDefault();
        if (!text) return;
        onAdd(text);
        setInputText('');
    };

    return (
        <form className="todo-form" onSubmit={submitTodoHandler}>
            <input
                type="text"
                className="notebook-title"
                aria-label="New task"
                placeholder="What to do today..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
            />
            <button type="submit" className="todo-button" disabled={!text}>Add</button>
        </form>
    );
};

export default Form;
