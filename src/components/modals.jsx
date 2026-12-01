import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import us from '../assets/us-polaroid.jpg'
import lola from '../assets/lola-polaroid.jpg'

export function RSVPForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="confirm">
        <p className="confirm__big">Thank you!</p>
        <p>Your response has been recorded. If anything changes, just submit this form again with the same email.</p>
      </div>
    )
  }

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault() // prototype only: no backend yet
        setSent(true)
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <fieldset>
        <legend>Will you be there?</legend>
        <label className="radio">
          <input type="radio" name="attending" value="yes" required /> Joyfully accept
        </label>
        <label className="radio">
          <input type="radio" name="attending" value="no" /> Sadly decline
        </label>
      </fieldset>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Dietary requirements
        <input name="dietary" placeholder="None, or let us know" />
      </label>
      <label>
        Song request <span className="optional">(optional)</span>
        <input name="song" />
      </label>
      <label>
        Message <span className="optional">(optional)</span>
        <textarea name="message" rows="3" />
      </label>
      <button type="submit" className="btn">
        Send RSVP
      </button>
    </form>
  )
}

const faqs = [
  ['Is this reception only?', 'Yes. The ceremony is private.'],
  ['Dress code?', 'TBC. Think cocktail / smart formal. Teal, cream and warm tones are welcome.'],
  ['Where should I stay?', 'There’s a 15% discount if you stay at Ace Hotel. Booking details to come.'],
  ['Can I bring a plus one or kids?', 'Sorry, no. Space is limited and the invitation is for the named guests only (adults-only).'],
  ['Parking and transport?', 'TBC. See the map for the venue location.'],
  ['Dietary or accessibility needs?', 'Please let us know in the RSVP form.'],
  ['Gifts?', 'There will be a wishing well on the night.'],
]

export function FAQ() {
  return (
    <div className="faq">
      {faqs.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export function MapEmbed() {
  // Only mounted while the modal is open, so the iframe is effectively lazy-loaded.
  return (
    <div className="map">
      <iframe
        title="Map of Ace Hotel Sydney"
        src="https://www.google.com/maps?q=Ace+Hotel+Sydney&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}

export function Stay() {
  return (
    <>
      <p>Stay where the party is. Ace Hotel is offering our guests 15% off.</p>
      <p className="placeholder">Booking link / code and expiry date: TBC</p>
    </>
  )
}

export function Wishing() {
  return (
    <p>
      Your company is the best gift. If you’d like to give something anyway, there will be a wishing well on the night.
    </p>
  )
}

// ---- Our story: slideshow + timeline (placeholder content: swap in real photos and dates) ----

const slides = [
  { src: us, alt: 'Katharine and Kye', caption: 'Katharine and Kye' },
  { alt: 'Placeholder photo', caption: 'Photo 2: TBC' },
  { src: lola, alt: 'Lola the cat', caption: 'Lola, our cat' },
  { alt: 'Placeholder photo', caption: 'Photo 4: TBC' },
]

const timeline = [
  ['TBC', 'How we met', 'Placeholder: the story of how it all started.'],
  ['TBC', 'Our first date', 'Placeholder: where we went and what we remember.'],
  ['TBC', 'Lola joins the family', 'Placeholder: the day our cat moved in.'],
  ['TBC', 'The proposal', 'Placeholder: how the question was asked.'],
  ['2027', 'The wedding', 'Placeholder: celebrating with you at Kiln, Ace Hotel.'],
]

function Slideshow() {
  const [i, setI] = useState(0)
  const go = (d) => setI((n) => (n + d + slides.length) % slides.length)
  const slide = slides[i]

  return (
    <div
      className="slides"
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos of us"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
    >
      <div className="slides__frame">
        {slide.src ? (
          <img src={slide.src} alt={slide.alt} />
        ) : (
          <div className="slides__placeholder" role="img" aria-label={slide.alt}>
            Photo {i + 1}
          </div>
        )}
        <button type="button" className="slides__nav slides__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <button type="button" className="slides__nav slides__nav--next" onClick={() => go(1)} aria-label="Next photo">
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </div>
      <p className="slides__caption" aria-live="polite">
        {slide.caption} ({i + 1} of {slides.length})
      </p>
      <div className="slides__dots">
        {slides.map((s, n) => (
          <button
            key={n}
            type="button"
            className="slides__dot"
            aria-label={`Go to photo ${n + 1}`}
            aria-current={n === i}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </div>
  )
}

export function OurStory() {
  return (
    <>
      <Slideshow />
      <h3 className="story__heading">Our timeline</h3>
      <ol className="timeline">
        {timeline.map(([when, title, text]) => (
          <li key={title}>
            <span className="timeline__when">{when}</span>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
