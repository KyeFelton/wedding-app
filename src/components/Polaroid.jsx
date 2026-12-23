import { useLayoutEffect, useRef } from 'react'
import pin from '../assets/pin.png'

function SpeechBubble({ text, x = 50, y = 50, side = 'right', rotate = 0 }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const bubble = ref.current
    const copy = bubble.firstElementChild
    // Fit two lines without splitting words. At the minimum size, let long words wrap.
    function fit() {
      copy.style.overflowWrap = 'normal'
      for (const scale of [1, 0.95, 0.9, 0.85, 0.8, 0.75]) {
        bubble.style.setProperty('--fit', scale)
        const lineHeight = parseFloat(getComputedStyle(bubble).lineHeight)
        if (copy.scrollWidth <= copy.clientWidth && copy.offsetHeight <= 2 * lineHeight + 1) break
      }
      copy.style.overflowWrap = ''
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(bubble.parentElement)
    document.fonts.addEventListener('loadingdone', fit)
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', fit)
    }
  }, [text, x, side])

  return (
    <span
      ref={ref}
      className="bubble"
      data-side={side}
      style={{ '--tip-x': `${x}%`, '--tip-y': `${y}%`, rotate: `${rotate}deg` }}
    >
      <span>{text}</span>
    </span>
  )
}

// x / y place the polaroid on the fridge, in pixels of the 1024px-wide door photo.
// With an onClick the polaroid becomes clickable: a transparent <button> covers it (a <figure>
// can't live inside a <button>) and `label` is its accessible name. Hover lifts it slightly.
// A bubble can be a string or an object with text, x, y, side and rotate.
export default function Polaroid({ src, alt, objectPosition, onLoad, caption, rotate = 0, x, y, onClick, label, bubble, className = '' }) {
  const clickable = !!onClick
  return (
    <figure
      className={`polaroid ${clickable ? 'polaroid--clickable' : ''} ${className}`}
      style={{ '--r': `${rotate}deg`, '--x': x, '--y': y }}
    >
      <img src={pin} className="pin" alt="" />
      <div className="polaroid__photo">
        <img key={src} src={src} alt={alt} width="400" height="400" style={{ objectPosition }} onLoad={onLoad} />
        {bubble !== undefined && (
          <span className="polaroid__bubble-slot" role="status">
            {bubble && <SpeechBubble {...(typeof bubble === 'string' ? { text: bubble } : bubble)} />}
          </span>
        )}
      </div>
      <figcaption>{caption}</figcaption>
      {clickable && <button type="button" className="polaroid__hit" onClick={onClick} aria-label={label} />}
    </figure>
  )
}
