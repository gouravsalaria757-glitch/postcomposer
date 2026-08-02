import { useRef } from 'react'

export default function MediaUpload({ media, onAdd, onRemove }) {
  const inputRef = useRef(null)

  const handleFiles = (files) => {
    const items = Array.from(files).map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      type: file.type.startsWith('video') ? 'video' : 'image',
      url: URL.createObjectURL(file)
    }))
    onAdd(items)
  }

  return (
    <div className="media-upload">
      <div className="media-list">
        {media.map((item) => (
          <div key={item.id} className="media-thumb" title={item.name}>
            {item.type === 'image' ? (
              <img src={item.url} alt={item.name} />
            ) : (
              <video src={item.url} muted />
            )}
            <button
              type="button"
              className="media-remove"
              aria-label={`Remove ${item.name}`}
              onClick={() => onRemove(item.id)}
            >
              ×
            </button>
          </div>
        ))}

        <button
          type="button"
          className="media-add"
          onClick={() => inputRef.current?.click()}
        >
          <span className="media-add-icon">+</span>
          Add media
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files?.length) handleFiles(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}
