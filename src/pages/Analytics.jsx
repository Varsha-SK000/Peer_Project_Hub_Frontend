import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Analytics(){
  const [data, setData] = useState(null)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/analytics`)
      .then(res => setData(res.data))
      .catch(err => console.error(err))
  }, [])

  if(!data) return <div className="text-center py-8">Loading analytics...</div>
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 py-12">
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-8 text-purple-900">📊 Analytics</h1>
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border border-purple-200">
          <div className="text-sm text-slate-600 font-semibold mb-1">Total Projects</div>
          <div className="text-3xl font-bold text-purple-700">{data.totalProjects}</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border border-purple-200">
          <div className="text-sm text-slate-600 font-semibold mb-1">Total Users</div>
          <div className="text-3xl font-bold text-purple-700">{data.totalUsers}</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border border-purple-200">
          <div className="text-sm text-slate-600 font-semibold mb-2">Most Liked Project</div>
          {data.mostLiked ? (
            <div>
              <Link to={`/projects/${data.mostLiked._id}`} className="text-purple-600 hover:text-purple-800 font-semibold transition">{data.mostLiked.title}</Link>
              <div className="text-sm text-slate-600">Likes: {data.mostLiked.likes || 0}</div>
            </div>
          ) : <div className="text-slate-500">No projects yet</div>}
        </div>
      </div>
    </div>
    </div>
  )
}
