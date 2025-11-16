import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'

export default function Nav(){
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
    })
    return () => unsub()
  }, [])

  const doLogout = async () => {
    try{
      await signOut(auth)
    }catch(e){
      console.warn('signOut failed', e)
    }
    localStorage.removeItem('idToken')
    window.location.href = '/'
  }

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-purple-700 border-b border-purple-800 px-6 py-4 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex gap-8">
          <Link to="/" className="text-white hover:text-purple-100 font-semibold text-lg transition">📚 ProjectHub</Link>
          {user && (
            <>
              <Link to="/" className="text-white hover:text-purple-100 transition">Home</Link>
              <Link to="/create" className="text-white hover:text-purple-100 transition">Create</Link>
              <Link to="/favorites" className="text-white hover:text-purple-100 transition">Favorites</Link>
            </>
          )}
        </div>
        <div className="flex gap-4 items-center">
          {!user && <>
            <Link to="/signup" className="text-white hover:text-purple-100 transition">Sign Up</Link>
            <Link to="/login" className="text-white hover:text-purple-100 transition font-semibold">Login</Link>
          </>
          }
          {user && <>
            <Link to="/analytics" className="text-white hover:text-purple-100 transition">Analytics</Link>
            <span className="text-purple-100 text-sm font-semibold">{user.displayName || user.email}</span>
            <button onClick={doLogout} className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg font-medium transition shadow-md">Logout</button>
          </>}
        </div>
      </div>
    </nav>
  )
}
