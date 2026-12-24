import React from 'react'
import NavBar from './navbar/NavBar'
import { Routes, Route, Navigate } from 'react-router';
import Todo from './todo/Todo';
import Diary from './diary/Diary';


export const Main = () => {
    return (
        <div>
            <NavBar />
            <Routes>
                <Route path='/' element={<Navigate to="/diary" replace />} />
                <Route path='/home' element={null} />
                <Route path='/diary' element={<Diary />} />
                <Route path='/todo' element={<Todo />} />
                <Route path='*' element={<Navigate to="/home" replace />} />
            </Routes>
        </div>
    )
}

export default Main
