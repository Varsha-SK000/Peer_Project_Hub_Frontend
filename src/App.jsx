/**
 * ================================================================
 * ProjectHub - Frontend Application
 * ================================================================
 * 
 * TECH STACK CONSTRAINTS:
 * - Frontend: React.js 18.2, React Router v6, Axios
 * - CSS Framework: Tailwind CSS 3.3
 * - Build Tool: Vite 5.4
 * - Authentication: Firebase Authentication
 * 
 * ================================================================
 */

import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'  // React Router v6 - Client-side routing
import { onAuthStateChanged } from 'firebase/auth'  // Firebase auth state
import { auth } from './firebase'  // Firebase instance
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import CreateProject from './pages/CreateProject'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Favorites from './pages/Favorites'
import UserProfile from './pages/UserProfile'
import Analytics from './pages/Analytics'
import EditProject from './pages/EditProject'
import Nav from './components/Nav'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Listen to auth state changes
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  if (loading) return <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 flex items-center justify-center"><div className="text-purple-600 font-semibold text-lg">⏳ Loading...</div></div>

  // If not authenticated, show login page
  if (!user && window.location.pathname === '/') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100">
        <Nav />
        <Login />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100">
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
          <Route path="/projects/:id" element={user ? <ProjectDetails /> : <Navigate to="/login" />} />
          <Route path="/projects/:id/edit" element={user ? <EditProject /> : <Navigate to="/login" />} />
          <Route path="/create" element={user ? <CreateProject /> : <Navigate to="/login" />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup />} />
          <Route path="/favorites" element={user ? <Favorites /> : <Navigate to="/login" />} />
          <Route path="/profile/:uid" element={<UserProfile />} />
          <Route path="/analytics" element={user ? <Analytics /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  )
}
