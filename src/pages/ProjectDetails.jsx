import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { auth } from '../firebase'

export default function ProjectDetails(){
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [comment, setComment] = useState('')
  const [userRating, setUserRating] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [user, setUser] = useState(null)
  const [replyingTo, setReplyingTo] = useState(null)
  const [replyText, setReplyText] = useState('')

  useEffect(() => {
    auth.onAuthStateChanged(u => setUser(u))
    loadProject()
  }, [id])

  const loadProject = async () => {
    try{
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}`)
      setData(res.data)
      const token = localStorage.getItem('idToken')
      if (token && user) {
        const fav = res.data.project.favorites.includes(user.uid)
        setIsFavorite(fav)
        const userRate = res.data.project.ratings?.find(r => r.userUid === user.uid)
        setUserRating(userRate?.score || 0)
      }
    }catch(err){
      console.error(err)
    }
  }

  const submitComment = async () => {
    if (!comment.trim()) {
      alert('Comment cannot be empty');
      return;
    }
    if (user?.uid === data?.project?.authorUid) {
      alert('You cannot comment on your own project');
      return;
    }
    try{
      const token = localStorage.getItem('idToken')
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}/comments`, { text: comment }, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': user?.uid } })
      setComment('')
      loadProject()
      alert('Comment posted successfully!');
    }catch(err){
      console.error(err)
      const errorMsg = err?.response?.data?.message || 'Error posting comment';
      alert(errorMsg)
    }
  }

  const submitReply = async (parentCommentId) => {
    if (!replyText.trim()) {
      alert('Reply cannot be empty');
      return;
    }
    if (!user) {
      alert('You must be logged in to reply');
      return;
    }
    try{
      const token = localStorage.getItem('idToken')
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}/comments`, { text: replyText, parentCommentId }, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': user?.uid } })
      setReplyText('')
      setReplyingTo(null)
      loadProject()
      alert('Reply posted successfully!');
    }catch(err){
      console.error(err)
      const errorMsg = err?.response?.data?.message || 'Error posting reply';
      alert(errorMsg)
    }
  }

  const toggleFavorite = async () => {
    try{
      const token = localStorage.getItem('idToken')
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}/favorite`, {}, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': user?.uid } })
      setIsFavorite(res.data.isFavorite)
      loadProject()
    }catch(err){
      console.error(err)
      alert('Error toggling favorite')
    }
  }

  const submitRating = async (score) => {
    try{
      const token = localStorage.getItem('idToken')
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}/rate`, { score }, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': user?.uid } })
      setUserRating(score)
      loadProject()
    }catch(err){
      console.error(err)
      alert('Error rating project')
    }
  }

  if(!data) return <div className="text-center py-12 text-purple-600 font-semibold">⏳ Loading...</div>
  const { project, comments, author } = data
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-purple-100 py-8">
    <div className="max-w-3xl mx-auto px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-200 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-5xl font-bold text-purple-900 mb-3">{project.title}</h1>
            <p className="text-slate-600">by <Link to={`/profile/${project.authorUid}`} className="text-purple-600 hover:text-purple-800 font-semibold">{author?.email || 'Anonymous'}</Link></p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-4">
              <button onClick={toggleFavorite} className={`text-3xl transition ${isFavorite ? 'text-rose-500 scale-110' : 'text-slate-300 hover:text-slate-400'}`}>
                {isFavorite ? '❤️' : '🤍'}
              </button>
              <button onClick={async ()=>{
                try{
                  const token = localStorage.getItem('idToken')
                  const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}/like`, {}, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': user?.uid } })
                  loadProject()
                }catch(e){ console.error(e); alert('Error liking project') }
              }} className={`text-2xl flex flex-col items-center ${project.likedBy?.includes(user?.uid) ? 'text-amber-500' : 'text-slate-300 hover:text-slate-400'} transition`}>
                👍 <span className="text-sm font-bold">{project.likes || 0}</span>
              </button>
            </div>
            {user && user.uid === project.authorUid && (
              <div className="flex gap-2">
                <Link to={`/projects/${id}/edit`} className="px-3 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition">✏️ Edit</Link>
                <button onClick={async ()=>{
                  if(!confirm('Delete this project?')) return
                  try{
                    const token = localStorage.getItem('idToken')
                    await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/projects/${id}`, { headers: { Authorization: `Bearer ${token}`, 'x-client-uid': user?.uid } })
                    window.location.href = '/'
                  }catch(e){ console.error(e); alert('Error deleting') }
                }} className="px-3 py-2 bg-rose-500 text-white font-semibold rounded-lg hover:bg-rose-600 transition">🗑️ Delete</button>
              </div>
            )}
          </div>
        </div>
        
        <p className="text-slate-700 text-lg leading-relaxed mb-6 pb-6 border-b border-slate-200">{project.description}</p>
        
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags?.map((tag, i) => <span key={i} className="badge">{tag}</span>) || <span className="badge-secondary">no tags</span>}
          </div>
          {project.githubLink && <p className="mb-2"><a href={project.githubLink} target="_blank" rel="noreferrer" className="text-purple-600 hover:text-purple-800 font-semibold transition">🔗 GitHub Repository</a></p>}
          {project.demoLink && <p><a href={project.demoLink} target="_blank" rel="noreferrer" className="text-purple-600 hover:text-purple-800 font-semibold transition">🌐 Live Demo</a></p>}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border border-purple-200 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-600 text-sm font-semibold mb-1">RATING</p>
            <p className="text-3xl font-bold text-purple-700">⭐ {project.averageRating?.toFixed(1) || 'N/A'}</p>
            <p className="text-slate-600 text-sm">from {project.ratings?.length || 0} ratings</p>
          </div>
          {user && (
            <div>
              <p className="text-slate-600 text-sm font-semibold mb-2">YOUR RATING</p>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={()=>submitRating(s)} className={`text-3xl transition ${s <= userRating ? 'text-amber-400 scale-110' : 'text-slate-300 hover:text-amber-300'}`}>★</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 border border-purple-200">
        <h3 className="text-3xl font-bold text-purple-900 mb-6">💬 Comments ({comments?.length || 0})</h3>
        <div className="space-y-5 mb-8">
          {comments && comments.map(c => (
            <div key={c._id}>
              <div className="bg-gradient-to-r from-slate-50 to-purple-50 p-4 rounded-lg border border-slate-200 hover:border-purple-300 transition">
                <p className="font-semibold text-purple-700 text-sm mb-2">COMMENT</p>
                <p className="text-slate-700">{c.text}</p>
              </div>
              {c.replies && c.replies.length > 0 && (
                <div className="ml-6 mt-3 space-y-3 border-l-4 border-purple-300 pl-4">
                  {c.replies.map(reply => (
                    <div key={reply._id} className="bg-purple-50 p-3 rounded-lg border-l-2 border-purple-400 text-sm">
                      <p className="text-purple-600 font-medium mb-1">↳ REPLY</p>
                      <p className="text-slate-700">{reply.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {user && user.uid !== data?.project?.authorUid && (
                <button onClick={() => setReplyingTo(c._id)} className="text-sm text-purple-600 hover:text-purple-800 font-semibold mt-2 transition">↳ Reply</button>
              )}
              {replyingTo === c._id && (
                <div className="ml-6 mt-3 space-y-2 bg-purple-50 p-3 rounded-lg">
                  <textarea value={replyText} onChange={e => setReplyText(e.target.value)} rows={2} placeholder="Write your reply..." className="input-field text-sm" />
                  <div className="flex gap-2">
                    <button onClick={() => submitReply(c._id)} className="text-sm px-3 py-1 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition">Post Reply</button>
                    <button onClick={() => { setReplyingTo(null); setReplyText(''); }} className="text-sm px-3 py-1 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        {user && (
          <div className="space-y-3 border-t border-slate-200 pt-6">
            <label className="block font-semibold text-purple-900">Add a Comment</label>
            <textarea value={comment} onChange={e=>setComment(e.target.value)} rows={3} placeholder="Share your thoughts about this project..." className="input-field" />
            <button onClick={submitComment} className="bg-purple-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-purple-700 transition">Post Comment</button>
          </div>
        )}
        {!user && <div className="text-center py-8 bg-slate-50 rounded-lg"><p className="text-slate-600 font-medium">🔐 <Link to="/login" className="text-purple-600 hover:text-purple-800">Log in</Link> to leave comments</p></div>}
      </div>
    </div>
    </div>
  )
}
