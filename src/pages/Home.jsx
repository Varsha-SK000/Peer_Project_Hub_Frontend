/**
 * ================================================================
 * Home Page - Project Feed
 * ================================================================
 * 
 * FRONTEND TECH STACK:
 * - React.js 18.2 - Component UI framework
 * - React Router v6 - Client-side routing
 * - Axios - HTTP client for API calls
 * - Tailwind CSS 3.3 - Styling and responsive design
 * 
 * Features:
 * - Paginated project listing (5 per page)
 * - Search by title/description
 * - Filter by tags
 * - Project cards with rating and likes
 * 
 * ================================================================
 */

import React, { useEffect, useState } from 'react'  // React.js hooks
import axios from 'axios'                             // Axios HTTP client
import { Link } from 'react-router-dom'               // React Router navigation

export default function Home() {
  const [projects, setProjects] = useState([])
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const limit = 5

  useEffect(() => {
    // Axios - Make API call to fetch projects
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/projects`, { params: { page, limit, search, tag } })
      .then(res => {
        setProjects(res.data.projects)
        setTotal(res.data.total)
        setPages(res.data.pages)
      })
      .catch(err => console.error(err))
  }, [page, search, tag])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 py-12">
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-purple-900 mb-2">Project Feed</h1>
        <p className="text-slate-600">Discover amazing projects from students worldwide</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-purple-200">
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <input 
              type="text"
              placeholder="🔍 Search projects by title or description..." 
              value={search} 
              onChange={e=>setSearch(e.target.value)} 
              className="input-field" 
            />
          </div>
          <div className="flex gap-3">
            <input 
              type="text"
              placeholder="🏷️ Filter by tag..." 
              value={tag} 
              onChange={e=>setTag(e.target.value)} 
              className="input-field flex-1" 
            />
            <button type="submit" className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition">Search</button>
          </div>
        </form>
      </div>

      {projects.length === 0 && <div className="text-center py-12"><p className="text-slate-600 text-lg">No projects found. Be the first to create one! 🚀</p></div>}
      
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

      {pages > 1 && (
        <div className="flex justify-center gap-3 mt-10">
          <button onClick={()=>setPage(Math.max(1, page-1))} disabled={page === 1} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition">← Prev</button>
          <span className="px-6 py-2 bg-purple-100 text-purple-700 font-semibold rounded-lg">Page {page} of {pages}</span>
          <button onClick={()=>setPage(Math.min(pages, page+1))} disabled={page === pages} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition">Next →</button>
        </div>
      )}
    </div>
    </div>
  )
}
