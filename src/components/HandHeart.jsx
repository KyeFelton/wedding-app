// Hand-drawn heart to sit alongside Caveat captions (Caveat has no heart glyph).
// Sized in em and coloured with currentColor so it matches the caption text.
export default function HandHeart() {
  return (
    <svg className="hand-heart" viewBox="0 0 32 28" aria-hidden="true" focusable="false">
      <path
        d="M16 25.5 C10 21 3.2 16 3 9.8 C2.9 5.8 6 3.2 9.3 3.5 C12.2 3.8 14.7 5.6 16 8.2 C17.5 5.2 20.4 2.8 23.6 3.2 C27 3.6 29.3 6.6 28.8 10.2 C28 16.2 21.5 20.8 16 25.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
