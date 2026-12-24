import React, { useRef } from 'react'
import { FaBars } from 'react-icons/fa';
import { Link } from 'react-router';
import DateTime from '../DateTime'
import Sidebar from './Sidebar'
import './Navbar.css';

const NavBar = () => {
    const menu = useRef(null);
    return (
        <>
            <header className="topbar">
                <button
                    type="button"
                    className="menu-button"
                    aria-label="Open menu"
                    aria-haspopup="dialog"
                    onClick={() => menu.current.showModal()}
                >
                    <FaBars aria-hidden="true" />
                </button>
                <Link to="/diary" className="topbar-name">Today</Link>
                <DateTime />
            </header>
            <Sidebar ref={menu} />
        </>
    )
}

export default NavBar
