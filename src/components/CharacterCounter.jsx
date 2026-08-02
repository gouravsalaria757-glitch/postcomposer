export default function CharacterCounter({ length, limit, status }) {
  const percent = Math.min(100, Math.round((length / limit) * 100))

  return (
    <div className={`counter counter-${status}`}>
      <svg viewBox="0 0 36 36" className="counter-ring" aria-hidden="true">
        <path
          className="counter-ring-track"
          d="M18 2.5 a15.5 15.5 0 0 1 0 31 a15.5 15.5 0 0 1 0 -31"
        />
        <path
          className="counter-ring-fill"
          strokeDasharray={`${percent}, 100`}
          d="M18 2.5 a15.5 15.5 0 0 1 0 31 a15.5 15.5 0 0 1 0 -31"
        />
      </svg>
      <span className="counter-figures">
        {length.toLocaleString()}
        <span className="counter-limit">/{limit.toLocaleString()}</span>
      </span>
    </div>
  )
}
