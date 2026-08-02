import { useMemo, useState } from 'react'
import PlatformSelector from './PlatformSelector'
import MediaUpload from './MediaUpload'
import PlatformPreview from './PlatformPreview'
import { PLATFORMS, getPlatform, validateForPlatform } from '../data/platforms'

export default function PostComposer() {
  const [text, setText] = useState('')
  const [media, setMedia] = useState([])
  const [selected, setSelected] = useState(['twitter', 'instagram'])
  const [publishState, setPublishState] = useState('idle') // idle | success

  const togglePlatform = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
    setPublishState('idle')
  }

  const addMedia = (items) => {
    setMedia((prev) => [...prev, ...items])
    setPublishState('idle')
  }

  const removeMedia = (id) => {
    setMedia((prev) => prev.filter((m) => m.id !== id))
  }

  const selectedPlatforms = useMemo(
    () => selected.map(getPlatform).filter(Boolean),
    [selected]
  )

  const allValid = useMemo(() => {
    if (selectedPlatforms.length === 0) return false
    return selectedPlatforms.every((p) => validateForPlatform(p, { text, media }).isValid)
  }, [selectedPlatforms, text, media])

  const tightestLimit = useMemo(() => {
    if (selectedPlatforms.length === 0) return null
    return Math.min(...selectedPlatforms.map((p) => p.charLimit))
  }, [selectedPlatforms])

  const handlePublish = () => {
    if (!allValid) return
    setPublishState('success')
  }

  return (
    <div className="composer">
      <div className="composer-panel">
        <div className="composer-panel-head">
          <h2>Compose</h2>
          <span className="composer-eyebrow">
            {selectedPlatforms.length} platform{selectedPlatforms.length === 1 ? '' : 's'} selected
          </span>
        </div>

        <PlatformSelector selected={selected} onToggle={togglePlatform} />

        <textarea
          className="composer-textarea"
          placeholder="What do you want to share?"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setPublishState('idle')
          }}
          rows={6}
        />

        {tightestLimit !== null && (
          <p className="composer-hint">
            Tightest constraint among selected platforms: <strong>{tightestLimit.toLocaleString()}</strong> characters.
          </p>
        )}

        <MediaUpload media={media} onAdd={addMedia} onRemove={removeMedia} />

        <div className="composer-actions">
          <button
            type="button"
            className="btn-publish"
            disabled={!allValid}
            onClick={handlePublish}
          >
            {allValid ? 'Publish to selected platforms' : 'Resolve issues to publish'}
          </button>
          {publishState === 'success' && (
            <span className="publish-success">Published to {selectedPlatforms.length} platform{selectedPlatforms.length === 1 ? '' : 's'}.</span>
          )}
        </div>
      </div>

      <div className="composer-previews">
        <div className="composer-panel-head">
          <h2>Live preview</h2>
          <span className="composer-eyebrow">Updates as you type</span>
        </div>

        {selectedPlatforms.length === 0 ? (
          <div className="preview-empty">
            Select at least one platform above to see how your post will look and whether it meets that platform's rules.
          </div>
        ) : (
          <div className="preview-grid">
            {selectedPlatforms.map((platform) => (
              <PlatformPreview key={platform.id} platform={platform} text={text} media={media} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export { PLATFORMS }
