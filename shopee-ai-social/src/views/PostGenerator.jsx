import { useState } from 'react'
import PlatformTabs from '../components/PlatformTabs'
import { generateSocialPosts } from '../utils/ai'

export default function PostGenerator({ brands, onSavePost }) {
  const [productName, setProductName] = useState('')
  const [sellingPoints, setSellingPoints] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [platform, setPlatform] = useState('facebook')
  const [drives, setDrives] = useState({ freeShipping: true, discount: true, guarantee: true })
  const [generatedContent, setGeneratedContent] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const brandObj = brands.find(b => b.id === selectedBrand)
  const currentContent = generatedContent[platform] || ''

  const handleGenerate = async () => {
    if (!productName.trim()) return
    setIsLoading(true)
    setGeneratedContent({})
    setErrorMsg('')

    try {
      const result = await generateSocialPosts({
        productName,
        sellingPoints,
        drives,
        tone: brandObj?.tone || '專業熱情',
        brandName: brandObj?.name || '',
        niche: brandObj?.niche || ''
      })
      setGeneratedContent(result)
    } catch (error) {
      console.error(error)
      setErrorMsg(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    if (!currentContent) return
    navigator.clipboard.writeText(currentContent).then(() => {
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2000)
    })
  }

  const handleSavePost = () => {
    if (!currentContent) return
    const platforms = Object.keys(generatedContent)
    platforms.forEach(p => {
      onSavePost({
        id: Date.now().toString() + '-' + p,
        title: productName,
        content: generatedContent[p],
        platform: p,
        status: 'draft',
        scheduledTime: null,
        createdAt: new Date().toISOString(),
      })
    })
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">AI 貼文生成</h1>
        <p className="page-subtitle">輸入商品資訊，一鍵產出多平台社群文案</p>
      </div>

      <div className="generator-layout">
        {/* ── Left: Input Panel ── */}
        <div className="card">
          <div className="card-header">📦 商品資訊</div>
          <div className="card-body">
            {brands.length > 0 && (
              <div className="form-group">
                <label className="form-label">選擇品牌</label>
                <select
                  className="form-select"
                  value={selectedBrand}
                  onChange={e => setSelectedBrand(e.target.value)}
                >
                  <option value="">— 預設品牌 —</option>
                  {brands.map(b => (
                    <option key={b.id} value={b.id}>{b.name} ({b.tone})</option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">商品 / 活動名稱 *</label>
              <input
                className="form-input"
                placeholder="例如：夏季冰絲涼感 T-shirt"
                value={productName}
                onChange={e => setProductName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">核心賣點</label>
              <textarea
                className="form-textarea"
                placeholder="例如：冰絲材質超涼感、滿299免運、限量500件"
                value={sellingPoints}
                onChange={e => setSellingPoints(e.target.value)}
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">🎯 受眾痛點加成</label>
              <div className="toggle-group">
                <div className="toggle-item">
                  <span className="toggle-label">🚚 免運驅動</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={drives.freeShipping}
                      onChange={e => setDrives(d => ({ ...d, freeShipping: e.target.checked }))}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="toggle-item">
                  <span className="toggle-label">💰 低門檻折扣</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={drives.discount}
                      onChange={e => setDrives(d => ({ ...d, discount: e.target.checked }))}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="toggle-item">
                  <span className="toggle-label">🛡️ 安心保障</span>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={drives.guarantee}
                      onChange={e => setDrives(d => ({ ...d, guarantee: e.target.checked }))}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>
            </div>

            <button
              className="btn btn-primary btn-block btn-lg"
              onClick={handleGenerate}
              disabled={!productName.trim() || isLoading}
              style={{ marginBottom: '12px' }}
            >
              {isLoading ? '⏳ AI 正在生成文案...' : '✨ 一鍵生成多平台文案'}
            </button>

            {errorMsg && (
              <div style={{ color: 'var(--color-mall-red)', fontSize: 'var(--font-size-sm)', marginBottom: '12px', padding: '8px', background: '#ffebee', borderRadius: '4px' }}>
                ❌ 產生失敗：{errorMsg}
              </div>
            )}

            {Object.keys(generatedContent).length > 0 && (
              <button
                className="btn btn-secondary btn-block"
                onClick={handleSavePost}
              >
                💾 儲存所有平台貼文為草稿
              </button>
            )}
          </div>
        </div>

        {/* ── Right: Platform Preview ── */}
        <PlatformTabs
          activePlatform={platform}
          onSwitch={setPlatform}
          content={currentContent}
          isLoading={isLoading}
          brandName={brandObj?.name}
          onCopy={handleCopy}
        />
      </div>

      {showToast && (
        <div className="copy-toast">✅ 操作成功！</div>
      )}
    </div>
  )
}
