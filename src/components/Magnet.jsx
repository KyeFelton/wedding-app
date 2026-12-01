// A clickable magnet is a real <button> so it's keyboard accessible, and it gently animates
// to invite a click. Without an onClick it's a purely decorative, static magnet (a <div>).
// The artwork is decorative; the handwritten label is the button's accessible name.
// x / y / size are in pixels of the 1024px-wide door photo.
// `animation` picks the attention-grabbing effect: 'grow' | 'jerk' | 'glow' (all share one cycle, so they stay in sync).
export default function Magnet({ src, label, x, y, size = 150, rotate = 0, animation, onClick, className = '' }) {
  const style = { '--r': `${rotate}deg`, '--x': x, '--y': y, '--s': size }
  const img = <img src={src} alt="" width="320" height="320" draggable="false" />

  if (!onClick) {
    return (
      <div className={`magnet magnet--static ${className}`} style={style} aria-hidden="true">
        {img}
      </div>
    )
  }

  return (
    <button type="button" className={`magnet ${animation ? `magnet--${animation}` : ''} ${className}`} style={style} onClick={onClick}>
      {img}
      <span className="magnet__label">{label}</span>
    </button>
  )
}
