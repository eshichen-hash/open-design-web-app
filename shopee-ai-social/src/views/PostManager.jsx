import { useState } from 'react'

const PLATFORM_LABELS = {
  facebook: { icon: '📘', label: 'Facebook' },
  instagram: { icon: '📷', label: 'Instagram' },
  threads: { icon: '🧵', label: 'Threads' },
  line: { icon: '💬', label: 'LINE OA' },
}

export default function PostManager({ posts, onUpdateStatus, onDelete }) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPlatform, setFilterPlatform] = useState('all')

  const filtered = posts.filter(p => {
    if (filterStatus !== 'all' && p.status !== filterStatus) return false
    if (filterPlatform !== 'all' && p.platform !== filterPlatform) return false
    return true
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const statusBadge = (status) => {
    const map = {
      draft: { cls: 'badge-draft', text: '草稿' },
      scheduled: { cls: 'badge-scheduled', text: '排程中' },
      published: { cls: 'badge-published', text: '已發布' },
    }
    const s = map[status] || map.draft
    return <span className={`badge ${s.cls}`}>{s.text}</span>
  }

  const nextStatus = (current) => {
    const flow = { draft: 'scheduled', scheduled: 'published', published: 'draft' }
    return flow[current]
  }

  const formatDate = (d) => {
    if (!d) return '—'
    const date = new Date(d)
    return date.toLocaleDateString('zh-TW', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">排程管理</h1>
        <p className="page-subtitle">管理所有平台的貼文草稿、排程與已發布內容</p>
      </div>

      {/* ── Filters ── */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '16px',
        flexWrap: 'wrap',
      }}>
        {[
          { key: 'all', label: '全部' },
          { key: 'draft', label: '✏️ 草稿' },
          { key: 'scheduled', label: '📅 排程中' },
          { key: 'published', label: '🚀 已發布' },
        ].map(f => (
          <button
            key={f.key}
            className={`btn btn-sm ${filterStatus === f.key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterStatus(f.key)}
          >
            {f.label}
          </button>
        ))}

        <div style={{ width: 1, background: 'var(--color-border)', margin: '0 4px' }} />

        {[
          { key: 'all', label: '所有平台' },
          ...Object.entries(PLATFORM_LABELS).map(([k, v]) => ({ key: k, label: `${v.icon} ${v.label}` })),
        ].map(f => (
          <button
            key={f.key}
            className={`btn btn-sm ${filterPlatform === f.key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterPlatform(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ── Post List ── */}
      <div className="card">
        <div className="post-list">
          <div className="post-row post-row-header">
            <span>標題</span>
            <span>平台</span>
            <span>狀態</span>
            <span>建立時間</span>
            <span>操作</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <div className="empty-text">
                {posts.length === 0
                  ? '尚未建立任何貼文\n前往「AI 貼文生成」頁面開始產出第一篇文案吧！'
                  : '沒有符合篩選條件的貼文'}
              </div>
            </div>
          ) : (
            filtered.map(post => {
              const pl = PLATFORM_LABELS[post.platform] || { icon: '📄', label: post.platform }
              return (
                <div key={post.id} className="post-row">
                  <div className="post-title-cell">
                    <span className="post-title">{post.title}</span>
                    <span className="post-excerpt">{post.content?.slice(0, 60)}...</span>
                  </div>
                  <span className="platform-icon">{pl.icon} {pl.label}</span>
                  {statusBadge(post.status)}
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                    {formatDate(post.createdAt)}
                  </span>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      className="btn btn-ghost btn-sm"
                      title="切換狀態"
                      onClick={() => onUpdateStatus(post.id, nextStatus(post.status))}
                    >
                      🔄
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      title="刪除"
                      onClick={() => onDelete(post.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
