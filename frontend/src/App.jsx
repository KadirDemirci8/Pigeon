


import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Bookmarks from './pages/Bookmarks'

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import Explore from './pages/Explore'
import Notifications from './pages/Notifications'
import PostDetails from './pages/PostDetails'


function App() {


    return (
        <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
                path="/home"
                element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/explore"
                element={
                    <ProtectedRoute>
                        <Explore />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/notifications"
                element={
                    <ProtectedRoute>
                        <Notifications />
                    </ProtectedRoute>
                }
            />


            
            <Route
                path="/posts/:id"
                element={<PostDetails />}
            />


            
            <Route
                path="/bookmarks"
                element={
                    <ProtectedRoute>
                        <Bookmarks />
                    </ProtectedRoute>
                }
            />


            <Route
                path="/profile/:username"
                element={<Profile />}
            />
        </Routes>

        
    )
}

export default App
