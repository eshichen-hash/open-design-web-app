import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './views/Dashboard'
import PostGenerator from './views/PostGenerator'
import PostManager from './views/PostManager'
import BrandSettings from './views/BrandSettings'
import { supabase } from './supabaseClient'

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [brands, setBrands] = useState([])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data: brandsData } = await supabase.from('brand_settings').select('*')
    const { data: postsData } = await supabase.from('posts').select('*').order('created_at', { ascending: false })
    
    if (brandsData) {
      setBrands(brandsData.map(b => ({
        id: b.id,
        name: b.brand_name,
        niche: b.niche,
        tone: b.tone,
        hashtags: b.hashtags ? b.hashtags.split(',') : []
      })))
    }
    if (postsData) {
      setPosts(postsData.map(p => ({
        id: p.id,
        title: p.title,
        content: p.content,
        platform: p.platform,
        status: p.status,
        scheduledTime: p.scheduled_time,
        createdAt: p.created_at
      })))
    }
    setLoading(false)
  }

  /* ── Brand CRUD ── */
  const handleSaveBrand = async (brand) => {
    const { data, error } = await supabase.from('brand_settings').insert({
      brand_name: brand.name,
      niche: brand.niche,
      tone: brand.tone,
      hashtags: brand.hashtags.join(',')
    }).select().single()
    
    if (data && !error) {
      setBrands(prev => [...prev, {
        id: data.id,
        name: data.brand_name,
        niche: data.niche,
        tone: data.tone,
        hashtags: data.hashtags ? data.hashtags.split(',') : []
      }])
    }
  }

  const handleDeleteBrand = async (id) => {
    await supabase.from('brand_settings').delete().eq('id', id)
    setBrands(prev => prev.filter(b => b.id !== id))
  }

  /* ── Post CRUD ── */
  const handleSavePost = async (post) => {
    const { data, error } = await supabase.from('posts').insert({
      title: post.title,
      content: post.content,
      platform: post.platform,
      status: post.status,
      scheduled_time: post.scheduledTime
    }).select().single()

    if (data && !error) {
      setPosts(prev => [{
        id: data.id,
        title: data.title,
        content: data.content,
        platform: data.platform,
        status: data.status,
        scheduledTime: data.scheduled_time,
        createdAt: data.created_at
      }, ...prev])
    }
  }

  const handleUpdatePostStatus = async (id, newStatus) => {
    await supabase.from('posts').update({ status: newStatus }).eq('id', id)
    setPosts(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p))
  }

  const handleDeletePost = async (id) => {
    await supabase.from('posts').delete().eq('id', id)
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  /* ── Render current view ── */
  const renderView = () => {
    if (loading) {
      return (
        <div style={{ padding: 40, color: 'var(--color-text-secondary)' }}>
          ⏳ 正在從 Supabase 載入資料...
        </div>
      )
    }
    
    switch (currentView) {
      case 'dashboard':
        return <Dashboard posts={posts} />
      case 'generator':
        return <PostGenerator brands={brands} onSavePost={handleSavePost} />
      case 'manager':
        return <PostManager posts={posts} onUpdateStatus={handleUpdatePostStatus} onDelete={handleDeletePost} />
      case 'brand':
        return <BrandSettings brands={brands} onSave={handleSaveBrand} onDelete={handleDeleteBrand} />
      default:
        return <Dashboard posts={posts} />
    }
  }

  return (
    <div className="app-shell">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  )
}
