import Skeleton from './Skeleton'

const PLATFORM_CONFIG = {
  facebook: { label: 'Facebook', short: 'FB', avatar: 'f', avatarClass: 'fb', color: '#1877F2' },
  instagram: { label: 'Instagram', short: 'IG', avatar: '📷', avatarClass: 'ig', color: '#E4405F' },
  threads: { label: 'Threads', short: 'T', avatar: '@', avatarClass: 'threads', color: '#000000' },
  line: { label: 'LINE OA', short: 'L', avatar: 'L', avatarClass: 'line', color: '#06C755' },
}

export default function PlatformTabs({ activePlatform, onSwitch, content, isLoading, brandName, onCopy }) {
  const platforms = Object.keys(PLATFORM_CONFIG)
  const cfg = PLATFORM_CONFIG[activePlatform]

  return (
    <div className="card">
      <div className="tabs">
        {platforms.map(p => {
          const c = PLATFORM_CONFIG[p]
          return (
            <button
              key={p}
              className={`tab-btn ${activePlatform === p ? 'active' : ''}`}
              onClick={() => onSwitch(p)}
            >
              <span style={{ color: c.color, fontWeight: 700 }}>{c.short}</span>
              {c.label}
            </button>
          )
        })}
      </div>

      <div className="platform-preview">
        <div className="platform-preview-header">
          <div className={`platform-avatar ${cfg.avatarClass}`}>
            {cfg.avatar}
          </div>
          <div className="platform-meta">
            <div className="platform-name">{brandName || '我的蝦皮商店'}</div>
            <div className="platform-time">剛剛 · 🌐</div>
          </div>
        </div>

        <div className="platform-preview-body">
          {isLoading ? (
            <Skeleton lines={6} />
          ) : content ? (
            content
          ) : (
            <div className="empty-state" style={{ padding: '32px 16px' }}>
              <div className="empty-icon">📝</div>
              <div className="empty-text">在左側填寫商品資訊並點擊「生成文案」<br />即可在此即時預覽 {cfg.label} 貼文效果</div>
            </div>
          )}
        </div>

        {content && !isLoading && (
          <div className="platform-preview-footer">
            <button className="btn btn-sm btn-secondary" onClick={onCopy}>
              📋 一鍵複製
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
