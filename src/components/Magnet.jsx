import { useState } from 'react'

// x / y / size are in pixels of the 1024px-wide door photo.
// Menu magnets loop an idle animation. A clickAnimation plays once per activation.
export default function Magnet({ src, label, ariaLabel, x, y, size = 150, rotate = 0, animation, clickAnimation, onClick, className = '' }) {
  const [playing, setPlaying] = useState(false)
  const style = { '--r': `${rotate}deg`, '--x': x, '--y': y, '--s': size }
  const img = (
    <img src={src} alt="" width="320" height="320" draggable="false"
      onAnimationEnd={clickAnimation ? () => setPlaying(false) : undefined} />
  )

  if (!onClick && !clickAnimation) {
    return (
      <div className={`magnet magnet--static ${className}`} style={style} aria-hidden="true">
        {img}
      </div>
    )
  }

  return (
    <button
      type="button"
      className={`magnet ${animation ? `magnet--idle magnet--${animation}` : ''} ${className}`}
      style={style}
      aria-label={ariaLabel}
      data-playing={playing ? clickAnimation : undefined}
      onClick={clickAnimation ? () => setPlaying(true) : onClick}
    >
      {img}
      {label && <span className="magnet__label">{label}</span>}
    </button>
  )
}
