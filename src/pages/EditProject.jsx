import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import { auth } from '../firebase'

export default function EditProject(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [githubLink, setGithubLink] = useState('')
  const [demoLink, setDemoLink] = useState('')

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}`)
      .then(res => {
        const p = res.data.project
        setTitle(p.title)
        setDescription(p.description)
        setTags((p.tags||[]).join(', '))
        setGithubLink(p.githubLink || '')
        setDemoLink(p.demoLink || '')
      })
      .catch(err => console.error(err))
  }, [id])

  const submit = async () => {
    try{
      const token = localStorage.getItem('idToken')
      const body = { title, description, tags: tags.split(',').map(t=>t.trim()), githubLink, demoLink }
      await axios.put(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}`, body, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': auth.currentUser?.uid } })
      navigate(`/projects/${id}`)
    }catch(err){
      console.error(err)
      alert('Error updating project')
    }
  }

  const remove = async () => {
    if(!confirm('Delete this project?')) return
    try{
      const token = localStorage.getItem('idToken')
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}`, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': auth.currentUser?.uid } })
      navigate('/')
    }catch(err){
      console.error(err)
      alert('Error deleting project')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Edit Project</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input className="input-field" value={title} onChange={e=>setTitle(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea className="input-field" rows={4} value={description} onChange={e=>setDescription(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
          <input className="input-field" value={tags} onChange={e=>setTags(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Link</label>
          <input className="input-field" value={githubLink} onChange={e=>setGithubLink(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Demo / Vercel Link</label>
          <input className="input-field" value={demoLink} onChange={e=>setDemoLink(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <button onClick={submit} className="btn-primary">Save</button>
          <button onClick={remove} className="btn-secondary">Delete</button>
        </div>
      </div>
    </div>
  )
}
