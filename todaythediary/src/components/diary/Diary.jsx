import React, { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router';
import '../page.css';
import './Diary.css';
import { formatLong, formatShort, isDay, toKey } from '../../dates';
import { useStore } from '../../store';
import { useToday, watchClock } from '../../useToday';
import DayNav from './DayNav';
import EntryEditor from './EntryEditor';
import EntryList from './EntryList';
import { entriesStore } from './entries';

const HOUR = 60 * 60 * 1000;
const emptyEntry = { title: '', text: '' };

// /diary shows the current day, /diary/2026-12-24 a specific one
const Diary = () => {
    const { value: entries, saveFailed } = useStore(entriesStore);
    const today = useToday();
    const navigate = useNavigate();
    const { key: visit } = useLocation();
    const { date: dateInUrl } = useParams();
    const [currentDay, setCurrentDay] = useState(today);
    const [undo, setUndo] = useState(null);
    const lastEdit = useRef(0);
    const page = useRef(null);

    // An entry can be dated tomorrow when it was written in another time zone
    const canOpen = dateInUrl && isDay(dateInUrl) && (dateInUrl <= today || dateInUrl in entries);
    const date = canOpen ? dateInUrl : currentDay;

    // The current day is looked up on every visit...
    useEffect(() => {
        setCurrentDay(toKey(new Date()));
    }, [visit]);
    // ...and when a new day starts, unless someone is still writing past midnight
    useEffect(() => watchClock(() => {
        if (Date.now() - lastEdit.current > HOUR) setCurrentDay(toKey(new Date()));
    }), []);

    useEffect(() => {
        document.title = `${formatLong(date, today)} · Today`;
    }, [date, today]);

    // On a phone the list is below the entry, so go back up to the entry that was opened
    useEffect(() => {
        page.current?.scrollTo(0, 0);
    }, [date]);

    if (dateInUrl && !canOpen) return <Navigate to="/diary" replace />;

    const pathTo = (day) => (day === today ? '/diary' : `/diary/${day}`);

    // Every change is stored straight away, so nothing is lost without pressing Save
    const update = (change) => {
        setUndo(null);
        return entriesStore.update(change);
    };

    const removeDay = ({ [date]: _removed, ...rest }) => rest;

    const changeEntry = (changes) => {
        lastEdit.current = Date.now();
        update((latest) => {
            const entry = { ...emptyEntry, ...latest[date], ...changes };
            return entry.title || entry.text ? { ...latest, [date]: entry } : removeDay(latest);
        });
    };

    const deleteEntry = () => {
        const entry = entries[date];
        update(removeDay);
        setUndo({
            message: `Deleted the entry for ${formatShort(date)}.`,
            restore: () => update((latest) => ({ [date]: entry, ...latest })),
        });
    };

    return (
        <div className="page diary" ref={page}>
            <main className="page-main">
                <DayNav date={date} today={today} onOpen={(day, options) => navigate(pathTo(day), options)} />
                <EntryEditor
                    key={date}
                    entry={entries[date] ?? emptyEntry}
                    saveFailed={saveFailed}
                    undo={undo}
                    onChange={changeEntry}
                    onSave={() => entriesStore.update((latest) => latest)}
                    onDelete={deleteEntry}
                />
            </main>
            <EntryList entries={entries} selected={date} pathTo={pathTo} />
        </div>
    );
};

export default Diary;
