import React, { useRef } from 'react'
import { FaBars } from 'react-icons/fa';
import DateTime from '../DateTime'
import Sidebar from './Sidebar'
import './Navbar.css';

const NavBar = () => {
    const menu = useRef(null);
    return (
        <>
            <div className="col-12 mainbar bg-dark d-flex px-3">
                <div className="navbar">
                    <button
                        type="button"
                        className="menu-button"
                        aria-label="Open menu"
                        aria-haspopup="dialog"
                        onClick={() => menu.current.showModal()}
                    >
                        <FaBars aria-hidden="true" />
                    </button>
                </div>
                <h3 className="text-light showtext " style={{width: '500px', fontFamily:'Aladin'}} >Today</h3>
                <DateTime />
            </div>
            <Sidebar ref={menu} />
        </>
    )
}

export default NavBar
