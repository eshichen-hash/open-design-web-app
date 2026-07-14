export default function Dashboard({ posts }) {
  const drafts = posts.filter(p => p.status === 'draft').length
  const scheduled = posts.filter(p => p.status === 'scheduled').length
  const published = posts.filter(p => p.status === 'published').length

  const platformCount = (platform) => posts.filter(p => p.platform === platform).length

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">系統總覽</h1>
        <p className="page-subtitle">蝦皮 AI 社群小編內容排程系統 — 快速檢視您的貼文狀態</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-value">{posts.length}</div>
          <div className="stat-label">總貼文數</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✏️</div>
          <div className="stat-value" style={{ color: 'var(--color-draft)' }}>{drafts}</div>
          <div className="stat-label">草稿</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-value" style={{ color: 'var(--color-scheduled)' }}>{scheduled}</div>
          <div className="stat-label">排程中</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚀</div>
          <div className="stat-value" style={{ color: 'var(--color-published)' }}>{published}</div>
          <div className="stat-label">已發布</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">各平台分佈</div>
        <div className="card-body">
          <div className="stats-grid" style={{ marginBottom: 0 }}>
            {[
              { key: 'facebook', icon: '📘', label: 'Facebook', color: 'var(--color-facebook)' },
              { key: 'instagram', icon: '📷', label: 'Instagram', color: 'var(--color-instagram)' },
              { key: 'threads', icon: '🧵', label: 'Threads', color: 'var(--color-threads)' },
              { key: 'line', icon: '💬', label: 'LINE OA', color: 'var(--color-line)' },
            ].map(p => (
              <div key={p.key} className="stat-card" style={{ borderLeft: `3px solid ${p.color}` }}>
                <div className="stat-icon">{p.icon}</div>
                <div className="stat-value">{platformCount(p.key)}</div>
                <div className="stat-label">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
