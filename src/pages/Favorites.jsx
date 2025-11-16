/**
 * ================================================================
 * Favorites Page - User's Bookmarked Projects
 * ================================================================
 * 
 * FRONTEND TECH STACK:
 * - React.js 18.2 - Component UI framework
 * - React Router v6 - Client-side routing
 * - Axios - HTTP client for API calls
 * - Tailwind CSS 3.3 - Styling
 * - Firebase Authentication - User auth state
 * 
 * ================================================================
 */

import React, { useState, useEffect } from 'react'
import axios from 'axios'                    // Axios HTTP client
import { Link } from 'react-router-dom'      // React Router navigation
import { auth } from '../firebase'           // Firebase auth instance

export default function Favorites() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        setLoading(true)
        setError(null)
        const token = localStorage.getItem('idToken')
        
        if (!token) {
          setError('Please log in to view favorites')
          setLoading(false)
          return
        }
        
        // Axios - Fetch user's favorite projects
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/projects/favorites`, { 
          headers: { 
            Authorization: `Bearer ${token}`, 
            'x-client-uid': auth.currentUser?.uid 
          } 
        })
        setProjects(res.data)
      } catch (err) {
        console.error('Error loading favorites:', err)
        setError(err?.response?.data?.message || 'Error loading favorites')
      } finally {
        setLoading(false)
      }
    }
    loadFavorites()
  }, [])

  if (loading) return <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 flex items-center justify-center"><div className="text-purple-600 font-semibold">⏳ Loading...</div></div>
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 py-12">
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-purple-900 mb-2">❤️ Favorite Projects</h1>
        <p className="text-slate-600">Your bookmarked projects</p>
      </div>
      
      {error && (
        <div className="bg-rose-50 border border-rose-300 rounded-lg p-4 mb-6 text-rose-700">
          ⚠️ {error}
        </div>
      )}

      {projects.length === 0 && !error && (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-purple-200">
          <p className="text-slate-600 text-lg mb-4">No favorites yet.</p>
          <Link to="/" className="text-purple-600 hover:text-purple-800 font-semibold transition">Browse projects →</Link>
        </div>
      )}
      
      <div className="space-y-5">
        {projects.map(p => (
          <div key={p._id} className="card bg-white border-l-4 border-l-purple-500 shadow-md hover:shadow-xl">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-2xl font-bold text-purple-900 flex-1">
                <Link to={`/projects/${p._id}`} className="text-purple-600 hover:text-purple-900 transition">{p.title}</Link>
              </h3>
              <div className="flex items-center gap-4 ml-4">
                <div className="text-center">
                  <div className="text-2xl">⭐</div>
                  <div className="text-amber-600 font-bold text-sm">{p.averageRating?.toFixed(1) || 'N/A'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl">👍</div>
                  <div className="text-slate-600 font-bold text-sm">{p.likes || 0}</div>
                </div>
              </div>
            </div>
            <p className="text-slate-700 mb-4 leading-relaxed">{p.description?.slice(0, 200)}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {p.tags?.map((tag, i) => <span key={i} className="badge text-xs">{tag}</span>) || <span className="badge-secondary text-xs">no tags</span>}
            </div>
            <div className="flex justify-between items-center text-sm">
              <Link to={`/profile/${p.authorUid}`} className="text-purple-600 hover:text-purple-800 font-medium transition">👤 View author</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}
