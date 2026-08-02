import { PLATFORMS } from '../data/platforms'

export default function PlatformSelector({ selected, onToggle }) {
  return (
    <div className="platform-row" role="group" aria-label="Select target platforms">
      {PLATFORMS.map((platform) => {
        const active = selected.includes(platform.id)
        return (
          <button
            key={platform.id}
            type="button"
            className={`platform-chip${active ? ' is-active' : ''}`}
            style={{ '--chip-color': platform.color }}
            aria-pressed={active}
            onClick={() => onToggle(platform.id)}
          >
            <span className="platform-chip-dot" />
            {platform.label}
          </button>
        )
      })}
    </div>
  )
}
