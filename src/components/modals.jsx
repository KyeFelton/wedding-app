import { useState } from 'react'
import { ChevronLeft, ChevronRight, LoaderCircle, Plus } from 'lucide-react'
import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'
import us from '../assets/us-polaroid.jpg'
import slide2 from '../assets/slideshow/2.jpeg'
import slide3 from '../assets/slideshow/3.jpeg'
import slide4 from '../assets/slideshow/4.jpeg'
import slide5 from '../assets/slideshow/5.jpeg'
import slide6 from '../assets/slideshow/6.jpeg'
import kiln from '../assets/kiln.jpg'
import kilnSunset from '../assets/kiln-sunset.avif'

const maxBatchWrites = 500 // One Firestore write per guest

export function RSVPForm({ onSubmitted }) {
  const [guestIds, setGuestIds] = useState([0])
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const multiple = guestIds.length > 1
  const sendLabel = 'Send'

  if (sent) {
    return (
      <div className="confirm">
        <p>
          {multiple ? `We've recorded responses for ${guestIds.length} guests.` : 'Your response has been recorded.'}
          {' '}If anything changes, please submit the form again.
        </p>
      </div>
    )
  }

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault()
        if (sending) return

        const formData = new FormData(e.currentTarget)
        const message = formData.get('message').trim()

        setSending(true)
        setError('')
        try {
          const rsvps = collection(db, 'rsvps')
          const batch = writeBatch(db)
          for (const id of guestIds) {
            batch.set(doc(rsvps), {
              name: formData.get(`name-${id}`).trim(),
              email: formData.get(`email-${id}`).trim(),
              attending: formData.get(`attending-${id}`) === 'yes',
              dietary: formData.get(`dietary-${id}`).trim(),
              message,
              createdAt: serverTimestamp(),
            })
          }
          await batch.commit()
          setSent(true)
          onSubmitted(true)
        } catch (submitError) {
          console.error('Failed to submit RSVP:', submitError)
          setError("We couldn't send your RSVP. Please check your connection and try again. Contact us if the problem persists.")
        } finally {
          setSending(false)
        }
      }}
    >
      {guestIds.map((id, index) => (
        <fieldset className="rsvp-guest" key={id} disabled={sending}>
          {multiple && (
            <legend>
              Guest {index + 1}
              <button
                type="button"
                className="rsvp-remove"
                aria-label={`Remove guest ${index + 1}`}
                disabled={sending}
                onClick={event => {
                  const nextId = guestIds[index + 1] ?? guestIds[index - 1]
                  event.currentTarget.form.elements.namedItem(`name-${nextId}`).focus()
                  setGuestIds(guestIds.filter(guestId => guestId !== id))
                }}
              >
                Remove
              </button>
            </legend>
          )}
          <label>
            Full Name
            <input
              name={`name-${id}`}
              autoComplete={index === 0 ? 'name' : 'off'}
              autoFocus={id !== 0}
              maxLength={99}
              pattern=".*\S.*"
              title="Please enter a full name."
              required
            />
          </label>
          <label>
            Email address <span className="optional">(optional)</span>
            <input
              type="email"
              name={`email-${id}`}
              autoComplete={index === 0 ? 'email' : 'off'}
              maxLength={254}
              pattern="[^@\s]+@[^@\s.]+(\.[^@\s.]+)+"
              title="Please enter an email address such as name@example.com."
            />
          </label>
          <fieldset className="rsvp-attendance">
            <legend>Attending?</legend>
            <label className="radio">
              <input type="radio" name={`attending-${id}`} value="yes" required /> Joyfully accept
            </label>
            <label className="radio">
              <input type="radio" name={`attending-${id}`} value="no" /> Sadly decline
            </label>
          </fieldset>
          <label>
            Dietary requirements <span className="optional">(optional)</span>
            <input name={`dietary-${id}`} maxLength={500} />
          </label>
        </fieldset>
      ))}
      <button
        type="button"
        className="rsvp-add"
        disabled={sending || guestIds.length >= maxBatchWrites}
        onClick={() => setGuestIds([...guestIds, guestIds.at(-1) + 1])}
      >
        <Plus aria-hidden="true" size={18} /> Add another guest
      </button>
      <label>
        Message for the couple <span className="optional">(optional)</span>
        <textarea name="message" placeholder="A message, song request, or anything else..." rows="3" maxLength={1000} disabled={sending} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="btn" disabled={sending} aria-label={sending ? 'Sending RSVP' : undefined}>
        {sending ? <LoaderCircle className="btn__spinner" aria-hidden="true" /> : sendLabel}
      </button>
    </form>
  )
}

export function FAQ() {
  return (
    <div className="faq">
      <details>
        <summary>Will there be a ceremony?</summary>
        <p>This will be a reception-only celebration. We plan to sign our marriage certificate at an NSW Registry earlier in the day, with immediate family only.</p>
      </details>
      <details>
        <summary>When do I need to RSVP?</summary>
        <p>Please RSVP by 2 June 2027.</p>
      </details>
      <details>
        <summary>Dress code</summary>
        <p>Formal attire is requested.</p>
      </details>
      <details>
        <summary>Where to stay?</summary>
        <p>There is a 15% discount if you stay at the Ace Hotel. We can provide a booking code down the line. Otherwise the venue is in the city, so there are many options for an overnight stay.</p>
      </details>
      <details>
        <summary>Can I bring a plus one or my children?</summary>
        <p>Unfortunately space is limited. We kindly ask only named guests on your invitation.</p>
      </details>
      <details>
        <summary>Dietary requirements</summary>
        <p>Please complete the RSVP form to state any dietary requirements.</p>
      </details>
      <details>
        <summary>Accessibility needs</summary>
        <p>Kiln is wheelchair accessible. Let us know if you need any specific accessibility requirements.</p>
      </details>
      <details>
        <summary>Gifts</summary>
        <p>We are very grateful you will be spending the day with us. If you do wish to give a gift, we will have a wishing well at the venue.</p>
      </details>
      <details>
        <summary>Additional questions?</summary>
        <p>Feel free to reach out to either of us if you have any more questions. You can also leave us a note in the RSVP form.</p>
      </details>
    </div>
  )
}

export function Event() {
  return (
    <div>
      <h3>Saturday, 2 October 2027</h3>
      <div className="modal__image">
        <img src={kilnSunset} alt="Kiln rooftop restaurant at sunset" />
      </div>
      <p><strong>Reception: 6pm–11pm</strong></p>
      <p>This will be a reception-only celebration. We plan to sign our marriage certificate at an NSW Registry earlier in the day, with immediate family only.</p>
      <p>Please arrive at 6pm, ready to settle in and celebrate. If you arrive early, the <a href="https://acehotel.com/sydney/eat-drink/the-lobby/">Lobby Bar</a> on the ground floor is open. Feel free to grab a drink while you wait.</p>
      <p>We will enjoy a four-course set menu, with beverages provided throughout the evening.</p>
      <p>Photos are very welcome. Capture the evening however you like. We would love it if you to share our celebration.</p>
    </div>
  )
}

export function Venue() {
  return (
    <div>
      <p>The reception will be held at Kiln, a rooftop restaurant and bar on the 18th floor of the Ace Hotel in Surry Hills.</p>
      <div className="modal__image">
        <img src={kiln} alt="Kiln restaurant, Ace Hotel, Sydney" />
      </div>
      <p>For more details, check out their <a href="https://acehotel.com/sydney/frequently-asked-questions/">FAQ</a>.</p>
      <h3>How to get there?</h3>
      <p>Kiln is located at 47 – 53 Wentworth Ave, Sydney, NSW 2000, Australia. It is within walking distance of Central Station.</p>
      <div className="map">
        <iframe
          title="Map of Ace Hotel Sydney"
          src="https://www.google.com/maps?q=Ace+Hotel+Sydney&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <h3>Parking</h3>
      <p>Unfortunately there is not onsite parking, however there are parking garages in the CBD area. Ace Hotel guests are offered a special rate of $50 per 24-hour period at Goulburn Street Car Park.</p>
    </div>
  )
}

// ---- Our story: slideshow + timeline (placeholder content: swap in real photos and dates) ----

const slides = [
  { src: us, alt: 'Katharine and Kye' },
  { src: slide5, alt: 'Photo 5' },
  { src: slide6, alt: 'Photo 6' },
  { src: slide2, alt: 'Photo 2' },
  { src: slide3, alt: 'Photo 3' },
  { src: slide4, alt: 'Photo 4' },
]

// The fridge already displays the couple's Polaroid.
export const modalPhotoSources = [
  ...slides.map(slide => slide.src).filter(src => src && src !== us),
  kiln,
  kilnSunset,
]

const timeline = [
  ['Feb 2020', 'How we met', 'INFO3333. Our tutor, Leonard, moved Kye from one group of five to another group of five. Luckily, Katharine was in his new group.'],
  ['Jun 2020', 'Our first date', 'We had dinner at a Malaysian restaurant in Chatswood. Kye ordered a laksa and wore a white t-shirt. Katharine ordered a fried dish that was too spicy for her.'],
  ['Jan 2023', 'We move in together', 'Our first apartment together was in Chippendale. It was close to the University of Sydney although we were both out of University and working full time at this point.'],
  ['Apr 2024', 'We buy an apartment', 'We move down the road to our new aparment in Surry Hills. This is our home now. We are slowing making it our own by adding art, furniture, boardgames, and a cat...'],
  ['Feb 2025', 'Lola joins the family', 'We welcome a shy cat called Hoisin from the local shelter into our home. Her new government name is now Lola Banana Felton Xu. She responds to nothing else except food.'],
  ['Dec 2025', 'The proposal', 'Kye surprised Katharine on a weekend in December. He asked Katharine if she wanted to walk to Carriagework markets and buy flowers, and then have lunch at Kyiv Social which he had made a reservation for. These activities were music to Katharine ears. They walk through the University of Sydney and sit on a table near the Old School Building. Kye gets on one knee and proposes to Katharine, to which she says yes, of course!'],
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
