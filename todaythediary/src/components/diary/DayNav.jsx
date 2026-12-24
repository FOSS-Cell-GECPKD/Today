import React, { useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { formatLong, shiftDay } from '../../dates';

const FIRST_DAY = '1900-01-01';

const DayNav = ({ date, today, onOpen }) => {
    const input = useRef(null);
    const lastChange = useRef(0);

    // React does not control this input, because it would reset it halfway through typing a date
    const showDate = () => {
        if (input.current.value !== date) input.current.value = date;
    };
    useEffect(showDate, [date]);

    const changeHandler = (e) => {
        const { value } = e.target;
        // While typing, the date is incomplete at first, or has a year like 0002
        if (value < FIRST_DAY || value > today) return;
        // Typing passes through other days. Those should not pile up behind the Back button.
        onOpen(value, { replace: Date.now() - lastChange.current < 2000 });
        lastChange.current = Date.now();
    };

    return (
        <div className="page-bar">
            <h1>{formatLong(date, today)}</h1>
            <button type="button" aria-label="Previous day" onClick={() => onOpen(shiftDay(date, -1))}>
                <FaChevronLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next day" disabled={date >= today} onClick={() => onOpen(shiftDay(date, 1))}>
                <FaChevronRight aria-hidden="true" />
            </button>
            {date !== today && <button type="button" onClick={() => onOpen(today)}>Today</button>}
            <input
                ref={input}
                type="date"
                aria-label="Go to date"
                defaultValue={date}
                min={FIRST_DAY}
                max={today}
                onChange={changeHandler}
                onBlur={showDate}
            />
        </div>
    );
};

export default DayNav;
