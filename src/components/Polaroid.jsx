import pin from "../assets/pin.png"

// x / y place the polaroid on the fridge, in pixels of the 1024px-wide door photo.
// With an onClick the polaroid becomes clickable: a transparent <button> covers it (a <figure>
// can't live inside a <button>) and `label` is its accessible name. Hover lifts it slightly.
// `bubble` (optional) is shown in a speech bubble above the polaroid; pass null to hide it.
export default function Polaroid({ src, alt, caption, rotate = 0, x, y, onClick, label, bubble, className = '' }) {
  const clickable = !!onClick
  return (
    <figure
      className={`polaroid ${clickable ? 'polaroid--clickable' : ''} ${className}`}
      style={{ '--r': `${rotate}deg`, '--x': x, '--y': y }}
    >
      <img src={pin} className="pin" alt="" />
      <img src={src} alt={alt} width="400" height="400" />
      <figcaption>{caption}</figcaption>
      {clickable && <button type="button" className="polaroid__hit" onClick={onClick} aria-label={label} />}
      {bubble !== undefined && (
        <span className="polaroid__bubble-slot" role="status">
          {bubble && <span className="bubble">{bubble}</span>}
        </span>
      )}
    </figure>
  )
}
