import React, { useEffect, useRef, useState } from 'react';
import PageStatus from '../PageStatus';
import { isBlank } from './entries';

const EntryEditor = ({ entry, saveFailed, undo, onChange, onSave, onDelete }) => {
    const [savedAt, setSavedAt] = useState('');
    const text = useRef(null);
    const written = !isBlank(entry);

    const change = (changes) => {
        setSavedAt('');
        onChange(changes);
    };

    const save = () => {
        const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        setSavedAt(onSave() ? time : '');
    };

    // Ctrl+S saves the entry wherever the focus is, instead of opening the browser's "Save page" window
    useEffect(() => {
        const shortcutHandler = (e) => {
            if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 's') {
                e.preventDefault();
                save();
            }
        };
        window.addEventListener('keydown', shortcutHandler);
        return () => window.removeEventListener('keydown', shortcutHandler);
    });

    const titleKeyHandler = (e) => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault();
            text.current.focus();
        }
    };

    let status = '';
    if (written) status = savedAt ? `Saved at ${savedAt}` : 'Saved as you write';

    return (
        <>
            <input
                type="text"
                className="diary-title"
                aria-label="Title"
                placeholder="Title"
                value={entry.title}
                onChange={(e) => change({ title: e.target.value })}
                onKeyDown={titleKeyHandler}
            />
            <textarea
                ref={text}
                className="diary-text"
                aria-label="Diary entry"
                placeholder="Write about your day..."
                value={entry.text}
                onChange={(e) => change({ text: e.target.value })}
            />
            <div className="page-bar">
                <PageStatus saveFailed={saveFailed} undo={undo}>{status}</PageStatus>
                {written && <button type="button" className="page-danger" onClick={onDelete}>Delete</button>}
                <button type="button" className="page-primary" disabled={!written} onClick={save}>Save</button>
            </div>
        </>
    );
};

export default EntryEditor;
