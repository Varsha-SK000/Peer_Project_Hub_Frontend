/**
 * ================================================================
 * Signup Page - User Registration
 * ================================================================
 * 
 * FRONTEND TECH STACK:
 * - React.js 18.2 - Component UI framework
 * - Firebase Authentication - Email/Password signup
 * - Axios - HTTP client for backend user creation
 * - Tailwind CSS 3.3 - Styling
 * 
 * Flow:
 * 1. User enters email and password
 * 2. Firebase creates user account
 * 3. Backend user document created
 * 4. ID token stored in localStorage
 * 5. Redirect to home page
 * 
 * ================================================================
 */

import React, { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'  // Firebase Auth method
import { auth } from '../firebase'                               // Firebase auth instance
import { Link } from 'react-router-dom'                          // React Router navigation
import axios from 'axios'                                        // Axios HTTP client

export default function Signup(){
  const [email, setEmail] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    try{
      setError('')
      setLoading(true)

      // Validation
      if (!email || !password || !confirmPassword || !displayName) {
        setError('All fields are required.')
        setLoading(false)
        return
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.')
        setLoading(false)
        return
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters long.')
        setLoading(false)
        return
      }

      // Firebase Authentication - Create user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Set display name
      await updateProfile(userCredential.user, { displayName })
      
      // Refresh user to get updated profile
      await userCredential.user.reload()
      
      const idToken = await userCredential.user.getIdToken()
      localStorage.setItem('idToken', idToken)
      
      // Create user document on backend
      try{
        const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/users`, { 
          email: userCredential.user.email, 
          displayName: userCredential.user.displayName || displayName
        }, { 
          headers: { 
            Authorization: `Bearer ${idToken}`, 
            'x-client-uid': userCredential.user.uid 
          } 
        })
        console.log('User created in backend:', response.data)
      }catch(e){
        console.warn('Failed to create backend user:', e?.response?.data || e.message || e)
      }
      
      window.location.href = '/'
    }catch(err){
      console.error(err)
      if (err.code === 'auth/email-already-in-use') {
        setError('Email already in use. Please login instead.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address.')
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak. Use at least 6 characters.')
      } else {
        setError(err.message || 'Signup failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-200">
          <h1 className="text-4xl font-bold mb-2 text-center text-purple-900">👋 Sign Up</h1>
          <p className="text-center text-slate-600 mb-8">Join ProjectHub and share your work</p>
          
          {error && (
            <div className="bg-rose-50 border border-rose-300 rounded-lg p-4 mb-6 text-rose-700 text-sm">
              ⚠️ {error}
            </div>
          )}
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-purple-900 mb-2">👤 Display Name</label>
              <input 
                placeholder="Your name" 
                value={displayName} 
                onChange={e=>setDisplayName(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-slate-100 disabled:cursor-not-allowed" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-purple-900 mb-2">📧 Email Address</label>
              <input 
                placeholder="your@email.com" 
                value={email} 
                onChange={e=>setEmail(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-slate-100 disabled:cursor-not-allowed" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-purple-900 mb-2">🔑 Password</label>
              <input 
                placeholder="Create a secure password" 
                type="password" 
                value={password} 
                onChange={e=>setPassword(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-slate-100 disabled:cursor-not-allowed" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-purple-900 mb-2">🔐 Confirm Password</label>
              <input 
                placeholder="Confirm your password" 
                type="password" 
                value={confirmPassword} 
                onChange={e=>setConfirmPassword(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-slate-100 disabled:cursor-not-allowed" 
              />
            </div>
            <button 
              onClick={submit} 
              disabled={loading}
              className="w-full font-semibold py-3 text-lg bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Creating account...' : 'Create Account'}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 text-center">
            <p className="text-slate-600 text-sm">Already have an account?</p>
            <Link to="/login" className="text-purple-600 hover:text-purple-800 font-semibold transition mt-2 inline-block">
              Login here →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
