import { useState } from 'react'

export default function BrandSettings({ brands, onSave, onDelete }) {
  const [name, setName] = useState('')
  const [niche, setNiche] = useState('')
  const [tone, setTone] = useState('專業熱情')
  const [hashtags, setHashtags] = useState('')

  const toneOptions = ['專業熱情', '幽默搞笑', '溫柔文青', '直接促銷', '年輕活潑']

  const toneExamples = {
    '專業熱情': '🔥 限時優惠！高品質商品直送到你手上！立即下單享受超值折扣，品質保證讓你買得安心～',
    '幽默搞笑': '又到了月底吃土的日子…但這個價格我真的忍不住 🤣 反正都吃土了不如多買一件（邏輯正確✅）',
    '溫柔文青': '生活中的每一個小確幸，都值得被好好珍惜 🌿 用心挑選的質感好物，溫柔地陪伴你每一天。',
    '直接促銷': '⚡ 現在下單折$100！免運費！限量500組賣完就沒了！別猶豫了手刀搶購 👉',
    '年輕活潑': 'OMG 這也太好買了吧！！🤩 姐妹們衝啊～超高CP值不買真的會後悔！已回購第三次了啦 💕',
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onSave({
      id: Date.now().toString(),
      name: name.trim(),
      niche: niche.trim(),
      tone,
      hashtags: hashtags.split(',').map(t => t.trim()).filter(Boolean),
    })
    setName('')
    setNiche('')
    setTone('專業熱情')
    setHashtags('')
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">品牌設定</h1>
        <p className="page-subtitle">設定您的品牌資料，讓 AI 產出的文案精準對齊品牌調性</p>
      </div>

      <div className="generator-layout">
        {/* Left: Form */}
        <div className="card">
          <div className="card-header">新增 / 編輯品牌</div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">品牌名稱 *</label>
                <input
                  className="form-input"
                  placeholder="例如：LALA 生活好物"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">主要販售品類 (Niche)</label>
                <input
                  className="form-input"
                  placeholder="例如：服飾、3C小物、生活雜貨"
                  value={niche}
                  onChange={e => setNiche(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">品牌語氣 (Tone of Voice)</label>
                <select
                  className="form-select"
                  value={tone}
                  onChange={e => setTone(e.target.value)}
                >
                  {toneOptions.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="form-hint" style={{
                  marginTop: '12px',
                  padding: '12px',
                  background: 'var(--color-primary-light)',
                  borderRadius: 'var(--radius-base)',
                  lineHeight: 1.7,
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-primary)'
                }}>
                  💡 <strong>語氣預覽：</strong>{toneExamples[tone]}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">預設 Hashtags</label>
                <input
                  className="form-input"
                  placeholder="用逗號分隔，例如：蝦皮免運,買到賺到,限時優惠"
                  value={hashtags}
                  onChange={e => setHashtags(e.target.value)}
                />
                <div className="form-hint">AI 生成文案時會自動追加這些 Hashtags</div>
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-lg">
                💾 儲存品牌設定
              </button>
            </form>
          </div>
        </div>

        {/* Right: Brand list */}
        <div className="card">
          <div className="card-header">已儲存的品牌 ({brands.length})</div>
          <div className="card-body">
            {brands.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏷️</div>
                <div className="empty-text">尚未新增任何品牌<br />在左側表單中設定您的第一組品牌吧！</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {brands.map(b => (
                  <div key={b.id} style={{
                    padding: '16px',
                    background: 'var(--color-bg)',
                    borderRadius: 'var(--radius-base)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>{b.name}</div>
                      <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                        {b.niche && <span>📦 {b.niche} · </span>}
                        🎤 {b.tone}
                      </div>
                      {b.hashtags?.length > 0 && (
                        <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', marginTop: 4 }}>
                          {b.hashtags.map(h => `#${h}`).join(' ')}
                        </div>
                      )}
                    </div>
                    <button className="btn btn-ghost btn-sm" onClick={() => onDelete(b.id)}>
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
