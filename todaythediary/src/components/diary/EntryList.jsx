import React, { memo, useState } from 'react';
import { Link } from 'react-router';
import { formatLong, formatShort } from '../../dates';
import { isBlank } from './entries';

// Memoised, because typing in one entry should not redraw years of others
const EntryRow = memo(({ date, to, entry, current }) => (
    <li>
        <Link to={to} aria-current={current ? 'page' : undefined}>
            <span className="diary-list-date">{formatShort(date)}</span>
            <span className="diary-list-title">{entry.title.trim() || entry.text.trim().slice(0, 100)}</span>
        </Link>
    </li>
));

const matches = (date, { title, text }, query) =>
    `${formatShort(date)} ${formatLong(date)} ${title} ${text}`.toLowerCase().includes(query);

const EntryList = ({ entries, selected, pathTo }) => {
    const [search, setSearch] = useState('');
    const query = search.trim().toLowerCase();
    const dates = Object.keys(entries).filter((date) => !isBlank(entries[date])).sort().reverse();
    const shown = query ? dates.filter((date) => matches(date, entries[date], query)) : dates;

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
                {shown.map((date) => (
                    <EntryRow key={date} date={date} to={pathTo(date)} entry={entries[date]} current={date === selected} />
                ))}
            </ul>
        </aside>
    );
};

export default EntryList;
