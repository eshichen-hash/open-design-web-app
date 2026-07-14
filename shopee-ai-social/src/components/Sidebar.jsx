export default function Sidebar({ currentView, onNavigate }) {
  const navItems = [
    { id: 'dashboard', icon: '📊', label: '系統總覽' },
    { id: 'generator', icon: '✨', label: 'AI 貼文生成' },
    { id: 'manager', icon: '📋', label: '排程管理' },
    { id: 'brand', icon: '🏷️', label: '品牌設定' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">S</div>
        <div className="sidebar-brand">
          <span className="sidebar-brand-name">蝦皮 AI 小編</span>
          <span className="sidebar-brand-sub">Social Media Manager</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        © 2026 Shopee AI Social · v1.0
      </div>
    </aside>
  )
}
