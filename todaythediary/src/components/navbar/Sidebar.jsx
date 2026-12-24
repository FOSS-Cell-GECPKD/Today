import React from 'react'
import { NavLink } from "react-router";
import { AiOutlineClose } from 'react-icons/ai';
import './Navbar.css';

const links = [
    { to: '/diary', label: 'Diary' },
    { to: '/todo', label: 'ToDo' },
    { to: '/social', label: 'Go Social' },
    { to: '/contactus', label: 'contact us' },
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
                <button type="button" className="menu-button sidebar-close" aria-label="Close menu" onClick={close}>
                    <AiOutlineClose aria-hidden="true" />
                </button>
                <NavLink to="/home" className="sidebar-brand" onClick={close}>Today</NavLink>
                <img src="/assets/download.jpg" className="profile" width="110" height="110" alt="" />
                <h6>live love laugh</h6>
                <nav>
                    {links.map(({ to, label }) => (
                        <NavLink key={to} to={to} onClick={close}>{label}</NavLink>
                    ))}
                </nav>
            </div>
        </dialog>
    )
}

export default Sidebar
