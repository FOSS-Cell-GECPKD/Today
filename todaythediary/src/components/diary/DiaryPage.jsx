import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { formatDate, shiftDay, toKey } from './entries';

const DiaryPage = ({ date, entry, exists, savedAt, saveFailed, onChange, onSave, onDelete, onSelectDate }) => {
    const today = toKey(new Date());

    const deleteHandler = () => {
        if (window.confirm('Delete this entry? This cannot be undone.')) onDelete();
    };

    const shortcutHandler = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            e.preventDefault();
            if (exists) onSave();
        }
    };

    let status = '';
    if (exists) status = 'Saved as you write';
    if (savedAt) status = `Saved at ${savedAt}`;
    if (saveFailed) status = 'Could not save. Your browser storage is full or blocked.';

    return (
        <main className="notebook-page" onKeyDown={shortcutHandler}>
            <div className="notebook-bar diary-dates">
                <button type="button" aria-label="Previous day" onClick={() => onSelectDate(shiftDay(date, -1))}>
                    <FaChevronLeft />
                </button>
                <button type="button" aria-label="Next day" disabled={date >= today} onClick={() => onSelectDate(shiftDay(date, 1))}>
                    <FaChevronRight />
                </button>
                {date !== today && <button type="button" onClick={() => onSelectDate(today)}>Today</button>}
                <input
                    type="date"
                    aria-label="Go to date"
                    value={date}
                    max={today}
                    onChange={(e) => {
                        const value = e.target.value;
                        if (value && value <= today) onSelectDate(value);
                    }}
                />
            </div>

            <div className="notebook-paper">
                <h2>{formatDate(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h2>
                <input
                    type="text"
                    className="notebook-title"
                    aria-label="Title"
                    placeholder="Title (optional)"
                    value={entry.title}
                    onChange={(e) => onChange({ title: e.target.value })}
                />
                <textarea
                    className="notebook-lines diary-text"
                    aria-label="Diary entry"
                    placeholder="Dear Diary, today..."
                    value={entry.text}
                    onChange={(e) => onChange({ text: e.target.value })}
                />
            </div>

            <div className="notebook-bar">
                <span role="status" className={`notebook-status ${saveFailed ? 'notebook-error' : ''}`}>{status}</span>
                {exists && <button type="button" className="notebook-danger" onClick={deleteHandler}>Delete</button>}
                <button type="button" className="notebook-primary" disabled={!exists} onClick={onSave}>Save</button>
            </div>
        </main>
    );
};

export default DiaryPage;
