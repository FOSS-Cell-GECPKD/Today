import React, { useEffect, useState } from 'react';
import '../notebook.css';
import './Diary.css';
import DiaryPage from './DiaryPage';
import EntryList from './EntryList';
import { STORAGE_KEY, loadEntries, saveEntries, toKey } from './entries';

const emptyEntry = { title: '', text: '' };

const Diary = () => {
    const [entries, setEntries] = useState(loadEntries);
    const [selected, setSelected] = useState(() => toKey(new Date()));
    const [savedAt, setSavedAt] = useState('');
    const [saveFailed, setSaveFailed] = useState(false);

    // Pick up entries written in another tab
    useEffect(() => {
        const onStorage = (e) => {
            if (e.key === STORAGE_KEY || e.key === null) setEntries(loadEntries());
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    // Every change is stored straight away, so nothing is lost without pressing Save
    const update = (next) => {
        setEntries(next);
        setSavedAt('');
        setSaveFailed(!saveEntries(next));
    };

    const removeEntry = () => {
        const { [selected]: _removed, ...rest } = entries;
        update(rest);
    };

    const changeEntry = (changes) => {
        const entry = { ...emptyEntry, ...entries[selected], ...changes };
        // A day that has been cleared out is not an entry any more
        if (!entry.title && !entry.text) removeEntry();
        else update({ ...entries, [selected]: entry });
    };

    const save = () => {
        const saved = saveEntries(entries);
        setSaveFailed(!saved);
        setSavedAt(saved ? new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '');
    };

    const selectDate = (date) => {
        setSelected(date);
        setSavedAt('');
    };

    return (
        <div className="notebook diary">
            <EntryList entries={entries} selected={selected} onSelect={selectDate} />
            <DiaryPage
                date={selected}
                entry={entries[selected] || emptyEntry}
                exists={selected in entries}
                savedAt={savedAt}
                saveFailed={saveFailed}
                onChange={changeEntry}
                onSave={save}
                onDelete={removeEntry}
                onSelectDate={selectDate}
            />
        </div>
    );
};

export default Diary;
