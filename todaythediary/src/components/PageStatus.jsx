import React, { useEffect, useRef } from 'react';

// The message at the bottom of a page, with an Undo button after something was removed.
// `undo` is { message, restore } or null.
const PageStatus = ({ saveFailed, undo, children }) => {
    const button = useRef(null);

    // When the button that removed it is gone too, the keyboard focus would be lost
    useEffect(() => {
        if (document.activeElement === document.body) button.current?.focus({ preventScroll: true });
    }, [undo]);

    return (
        <div className="page-status">
            <span role="status" className={saveFailed ? 'page-error' : ''}>
                {saveFailed ? 'Could not save. Your browser storage is full or blocked.' : undo?.message ?? children}
            </span>
            {undo && <button ref={button} type="button" onClick={undo.restore}>Undo</button>}
        </div>
    );
};

export default PageStatus;
