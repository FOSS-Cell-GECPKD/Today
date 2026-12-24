import React, { useState } from 'react';
import { formatDate } from './entries';

const EntryList = ({ entries, selected, onSelect }) => {
    const [search, setSearch] = useState('');
    const query = search.trim().toLowerCase();
    const dates = Object.keys(entries).sort().reverse();
    const shown = dates.filter((date) =>
        `${entries[date].title} ${entries[date].text}`.toLowerCase().includes(query)
    );

    return (
        <aside className="diary-list" aria-label="Diary entries">
            <input
                type="search"
                aria-label="Search entries"
                placeholder="Search entries"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            {shown.length === 0 && (
                <p>{dates.length === 0 ? 'Your entries will show up here.' : 'No entries match your search.'}</p>
            )}
            <ul>
                {shown.map((date) => {
                    const { title, text } = entries[date];
                    return (
                        <li key={date}>
                            <button type="button" aria-current={date === selected || undefined} onClick={() => onSelect(date)}>
                                <span className="diary-list-date">
                                    {formatDate(date, { day: 'numeric', month: 'short', year: 'numeric' })}
                                </span>
                                <span className="diary-list-title">{title || text.trim() || 'Untitled'}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
};

export default EntryList;
