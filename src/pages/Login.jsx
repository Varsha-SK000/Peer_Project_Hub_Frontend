/**
 * ================================================================
 * Login Page - User Authentication
 * ================================================================
 * 
 * FRONTEND TECH STACK:
 * - React.js 18.2 - Component UI framework
 * - Firebase Authentication - Email/Password login
 * - Axios - HTTP client for token storage
 * - Tailwind CSS 3.3 - Styling
 * 
 * Flow:
 * 1. User enters email and password
 * 2. Firebase authenticates the user
 * 3. ID token stored in localStorage
 * 4. Redirect to home page
 * 
 * ================================================================
 */

import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'  // Firebase Auth method
import { auth } from '../firebase'                           // Firebase auth instance
import { Link } from 'react-router-dom'                      // React Router navigation
import axios from 'axios'                                    // Axios HTTP client

export default function Login(){
  const [emailOrUsername, setEmailOrUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    try{
      setError('')
      setLoading(true)
      
      let loginEmail = emailOrUsername
      
      // Check if input is an email (contains @)
      if (!emailOrUsername.includes('@')) {
        // Treat as username/displayName - look up the email in backend
        try {
          console.log('Looking up username:', emailOrUsername)
          const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/users/email/${emailOrUsername}`)
          console.log('User found:', response.data)
          loginEmail = response.data.email
        } catch (err) {
          console.error('Username lookup failed:', err.response?.data || err.message)
          setError(`User "${emailOrUsername}" not found. Please check the username or use your email.`)
          setLoading(false)
          return
        }
      }
      
      // Firebase Authentication - Email/Password login
      const userCredential = await signInWithEmailAndPassword(auth, loginEmail, password)
      const idToken = await userCredential.user.getIdToken()
      localStorage.setItem('idToken', idToken)
      window.location.href = '/'
    }catch(err){
      console.error(err)
      if (err.code === 'auth/user-not-found') {
        setError('Email not found. Please sign up first.')
      } else if (err.code === 'auth/wrong-password') {
        setError('Incorrect password. Please try again.')
      } else if (err.code === 'auth/invalid-credential') {
        setError('Email or password is incorrect. Please try again or sign up.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address.')
      } else {
        setError(err.message || 'Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-200">
          <h1 className="text-4xl font-bold mb-2 text-center text-purple-900">🔐 Login</h1>
          <p className="text-center text-slate-600 mb-8">Welcome back to ProjectHub</p>
          
          {error && (
            <div className="bg-rose-50 border border-rose-300 rounded-lg p-4 mb-6 text-rose-700 text-sm">
              <div className="font-semibold mb-2">⚠️ {error}</div>
              {(error.includes('not found') || error.includes('not registered')) && (
                <Link to="/signup" className="text-purple-600 hover:text-purple-800 font-semibold underline">
                  Click here to sign up →
                </Link>
              )}
            </div>
          )}
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-purple-900 mb-2">👤 Username or Email</label>
              <input 
                placeholder="Enter your username or email" 
                value={emailOrUsername} 
                onChange={e=>setEmailOrUsername(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-slate-100 disabled:cursor-not-allowed" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-purple-900 mb-2">🔑 Password</label>
              <input 
                placeholder="Enter your password" 
                type="password" 
                value={password} 
                onChange={e=>setPassword(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-slate-100 disabled:cursor-not-allowed" 
              />
            </div>
            <button 
              onClick={submit} 
              disabled={loading}
              className="w-full font-semibold py-3 text-lg bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Logging in...' : 'Login'}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 text-center">
            <p className="text-slate-600 text-sm">Don't have an account?</p>
            <Link to="/signup" className="text-purple-600 hover:text-purple-800 font-semibold transition mt-2 inline-block">
              Sign up here →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
