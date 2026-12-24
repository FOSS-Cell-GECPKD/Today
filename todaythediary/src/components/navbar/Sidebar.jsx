import React from 'react'
import { NavLink } from "react-router";
import { AiOutlineClose } from 'react-icons/ai';
import Backup from './Backup';
import './Navbar.css';

const links = [
    { to: '/diary', label: 'Diary' },
    { to: '/todo', label: 'To-do' },
];

// A modal <dialog>: the browser handles Esc, keeps focus inside and returns it to the menu button
const Sidebar = ({ ref }) => {
    const close = () => ref.current.close();
    // The content fills the dialog, so a click on the dialog itself is on the backdrop
    const backdropHandler = (e) => {
        if (e.target === e.currentTarget) close();
    };

    return (
        <dialog ref={ref} className="sidebar" aria-label="Menu" onClick={backdropHandler}>
            <div className="sidebar-content">
                <button type="button" className="menu-button" aria-label="Close menu" onClick={close}>
                    <AiOutlineClose aria-hidden="true" />
                </button>
                <nav>
                    {links.map(({ to, label }) => (
                        <NavLink key={to} to={to} onClick={close}>{label}</NavLink>
                    ))}
                </nav>
                <Backup />
            </div>
        </dialog>
    )
}

export default Sidebar
