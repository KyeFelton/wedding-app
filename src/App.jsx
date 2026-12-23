import { useEffect, useRef, useState } from 'react'
import Magnet from './components/Magnet.jsx'
import Polaroid from './components/Polaroid.jsx'
import Paper from './components/Paper.jsx'
import InviteHint from './components/InviteHint.jsx'
import HandHeart from './components/HandHeart.jsx'
import Modal from './components/Modal.jsx'
import { FAQ, Venue, Event, RSVPForm, OurStory } from './components/modals.jsx'
import us from './assets/us-polaroid.jpg'
import lola from './assets/lola-2.jpeg'
import pandaMagnet from './assets/panda-magnet.png'
import sydneyMagnet from './assets/sydney-magnet.png'
import mushroomMagnet from './assets/mushroom-magnet.png'
import catMagnet from './assets/cat-magnet.png'
import sabahMagnet from './assets/sabah-magnet.png'
import carcassonneMagnet from './assets/carcassonne-magnet.png'
import nepalMagnet from './assets/nepal-magnet.png'
import londonMagnet from './assets/london-magnet.png'

const modals = {
  rsvp: { title: 'RSVP', description: 'Please let us know if you will be attending by 2 June 2027.' },
  faq: { title: 'FAQ', body: <FAQ /> },
  story: { title: 'Our story', description: 'Katharine and Kye', body: <OurStory /> },
  venue: { title: 'Venue', body: <Venue /> },
  event: { title: 'Event details', body: <Event /> },
}

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [rsvpSent, setRsvpSent] = useState(false)
  const current = openId && modals[openId]

  // A fresh key restarts Lola's animation and timeout on repeat clicks.
  const [hintId, setHintId] = useState(null)
  useEffect(() => {
    if (hintId === null) return
    const timer = setTimeout(() => setHintId(null), 4200)
    return () => clearTimeout(timer)
  }, [hintId])

  // Lola's "Meow" bubble shows for a few seconds; clicking again restarts the timer.
  const [meow, setMeow] = useState(false)
  const meowTimer = useRef(null)
  const meowAtLola = () => {
    setMeow(true)
    clearTimeout(meowTimer.current)
    meowTimer.current = setTimeout(() => setMeow(false), 2500)
  }
  useEffect(() => () => clearTimeout(meowTimer.current), [])

  return (
    <main className="wall">
      <div className="stage">
        <div className="plate" data-hint={hintId} onClick={() => setHintId(null)}>
          <span className="plate__bg plate__bg--head" aria-hidden="true" />
          <span className="plate__bg plate__bg--tail" aria-hidden="true" />

          {/* Handwriting on the blank note that is part of the door photo */}
          <div className="plate__note">
            <Paper />
            <button
              className="invite-hit"
              type="button"
              aria-label="Show how to use the fridge magnets"
              onClick={(event) => {
                event.stopPropagation()
                setHintId(id => (id ?? 0) + 1)
              }}
            />
          </div>
          <div className="sr-only" role="status">
            {hintId && 'Choose a magnet for Venue, Event details, RSVP or FAQ.'}
          </div>
          {hintId && <InviteHint key={hintId} />}
          <Magnet src={pandaMagnet} label="RSVP" x={655} y={885} size={150} rotate={-6} animation="grow" onClick={() => {
            setRsvpSent(false)
            setOpenId('rsvp')
          }} />

          {/* Everything else is scattered around the note (x / y in photo pixels, 1024 wide) */}
          <Polaroid src={us} alt="Katharine and Kye" caption={<HandHeart />} x={165} y={185} rotate={-5} label="Our story" className="polaroid--glow" onClick={() => setOpenId('story')} />
          <Polaroid src={lola} alt="Lola" caption="lola" x={575} y={1190} rotate={4} label="Say hi to Lola" onClick={meowAtLola} bubble={meow ? 'Meow' : null} className="polaroid--lola" />

          <Magnet src={sydneyMagnet} label="Venue" x={640} y={235} rotate={-7} animation="jerk" onClick={() => setOpenId('venue')} />
          <Magnet src={mushroomMagnet} label="FAQ" x={140} y={640} size={140} rotate={-5} animation="translate-y" onClick={() => setOpenId('faq')} />
          {/* Decorative only: no onClick, so it's static and not clickable */}
          <Magnet src={catMagnet} x={305} y={1320} rotate={5} size={200} />
          <Magnet src={londonMagnet} label="Event details" x={700} y={490} rotate={1} animation="translate-x" onClick={() => setOpenId('event')} className="magnet--event-details" />
          <Magnet src={sabahMagnet} x={221} y={1000} rotate={10} size={200} />
          {/* <Magnet src={carcassonneMagnet} x={772} y={590} rotate={8} /> */}
          {/* <Magnet src={nepalMagnet} x={172} y={1090} rotate={10} /> */}
          <span className="plate__grain" aria-hidden="true" />
        </div>
      </div>

      <Modal
        open={!!current}
        onOpenChange={(o) => {
          if (!o) {
            setOpenId(null)
            setRsvpSent(false)
          }
        }}
        title={rsvpSent ? 'Thank you!' : current?.title ?? ''}
        description={rsvpSent ? undefined : current?.description}
      >
        {openId === 'rsvp'
          ? <RSVPForm onSubmitted={setRsvpSent} />
          : current?.body}
      </Modal>
    </main>
  )
}
