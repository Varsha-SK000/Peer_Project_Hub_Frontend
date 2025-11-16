import React, { useState } from 'react'
import axios from 'axios'
import { auth } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function CreateProject(){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [githubLink, setGithubLink] = useState('')
  const [demoLink, setDemoLink] = useState('')
  const navigate = useNavigate()

  const submit = async () => {
    try{
      const token = localStorage.getItem('idToken')
      const body = { title, description, tags: tags.split(',').map(t=>t.trim()), githubLink, demoLink }
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/projects`, body, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': auth.currentUser?.uid } })
      navigate(`/projects/${res.data._id}`)
    }catch(err){
      console.error(err)
      alert('Error creating project. Make sure you are logged in.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 py-12">
    <div className="max-w-2xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-purple-900 mb-2">🚀 Create Project</h1>
        <p className="text-slate-600">Share your amazing project with the community</p>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-200">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-purple-900 mb-2">📋 Project Title</label>
            <input placeholder="Enter a catchy project title" value={title} onChange={e=>setTitle(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-purple-900 mb-2">📝 Description</label>
            <textarea placeholder="Tell us about your project, what it does, and what makes it special..." value={description} onChange={e=>setDescription(e.target.value)} rows={4} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-purple-900 mb-2">🏷️ Tags</label>
            <input placeholder="e.g., React, MongoDB, API (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-purple-900 mb-2">🔗 GitHub Link</label>
            <input placeholder="https://github.com/username/repo" value={githubLink} onChange={e=>setGithubLink(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-purple-900 mb-2">🌐 Live Demo / Vercel Link (optional)</label>
            <input placeholder="https://your-app.vercel.app" value={demoLink} onChange={e=>setDemoLink(e.target.value)} className="input-field" />
          </div>
          <button onClick={submit} className="mt-6 w-full text-lg font-semibold py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">Create Project</button>
        </div>
      </div>
    </div>
    </div>
  )
}
