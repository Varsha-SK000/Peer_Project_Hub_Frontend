import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function UserProfile(){
  const { uid } = useParams()
  const [data, setData] = useState(null)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/projects/user/${uid}`)
      .then(res => setData(res.data))
      .catch(err => console.error(err))
  }, [uid])

  if(!data) return <div className="text-center py-8">Loading...</div>
  const { user, projects } = data
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 py-12">
    <div className="max-w-2xl mx-auto px-4">
      <div className="bg-white p-8 rounded-lg mb-8 border border-purple-200 shadow-lg">
        <h1 className="text-4xl font-bold text-purple-900">{user?.email || 'User'}</h1>
        <p className="text-slate-700 mt-2">{user?.displayName || 'No bio'}</p>
        <p className="text-sm text-slate-600 mt-2">{projects?.length || 0} projects</p>
      </div>
      <h2 className="text-2xl font-bold mb-4 text-purple-900">Projects by this user</h2>
      {projects.length === 0 && <p className="text-slate-500">No projects yet.</p>}
      <div className="space-y-4">
        {projects.map(p => (
          <div key={p._id} className="bg-white rounded-lg shadow-md p-6 border border-purple-200">
            <h3 className="text-xl font-semibold text-purple-900">{p.title}</h3>
            <p className="text-slate-700">{p.description?.slice(0, 150)}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}
