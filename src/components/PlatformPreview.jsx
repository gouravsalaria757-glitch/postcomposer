import CharacterCounter from './CharacterCounter'
import { validateForPlatform } from '../data/platforms'

export default function PlatformPreview({ platform, text, media }) {
  const result = validateForPlatform(platform, { text, media })
  const truncated =
    result.charStatus === 'error' ? text.slice(0, platform.charLimit) : text

  return (
    <article className={`preview-card status-${result.status}`} style={{ '--chip-color': platform.color }}>
      <header className="preview-header">
        <span className="preview-platform">
          <span className="preview-dot" />
          {platform.label}
        </span>
        <CharacterCounter length={result.length} limit={platform.charLimit} status={result.charStatus} />
      </header>

      <p className="preview-text">
        {truncated || <span className="preview-placeholder">Nothing written yet.</span>}
        {result.charStatus === 'error' && (
          <mark className="preview-overflow">{text.slice(platform.charLimit)}</mark>
        )}
      </p>

      {media.length > 0 && (
        <div className="preview-media-strip">
          {media.slice(0, 4).map((m) => (
            <div key={m.id} className="preview-media-chip">
              {m.type === 'image' ? <img src={m.url} alt="" /> : <video src={m.url} muted />}
            </div>
          ))}
          {media.length > 4 && <span className="preview-media-more">+{media.length - 4}</span>}
        </div>
      )}

      <footer className="preview-footer">
        <span className="preview-hashtags">
          {result.hashtags.length} hashtag{result.hashtags.length === 1 ? '' : 's'}
        </span>
        <span className={`preview-badge badge-${result.status}`}>
          {result.status === 'ok' && 'Ready to publish'}
          {result.status === 'warning' && 'Review before publishing'}
          {result.status === 'error' && 'Cannot publish yet'}
        </span>
      </footer>

      {result.issues.length > 0 && (
        <ul className="preview-issues">
          {result.issues.map((issue, i) => (
            <li key={i} className={`issue-${issue.level}`}>
              {issue.message}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
