import lola from '../assets/slideshow/lola-slideshow/lola-1.jpeg'
import './InviteHint.css'

export default function InviteHint() {
  return (
    <div className="invite-hint" aria-hidden="true">
      <svg className="invite-hint__sticker" viewBox="0 0 480 400">
        <defs>
          <path id="lola-outline" d="M92 192 Q98 162 127 135 Q93 39 111 13 Q129 6 205 93 Q252 82 302 96 Q383 13 396 23 Q405 35 390 115 Q411 153 408 198 Q461 268 408 333 Q377 359 291 355 Q165 397 78 325 Q26 267 92 192 Z" />
          <clipPath id="lola-clip"><use href="#lola-outline" /></clipPath>
        </defs>
        <use href="#lola-outline" stroke="#fffdf6" strokeWidth="23" strokeLinejoin="round" />
        <image href={lola} width="480" height="480" clipPath="url(#lola-clip)" />
      </svg>
      <span className="invite-hint__bubble">Psst…<br />Click the magnets!</span>
    </div>
  )
}
