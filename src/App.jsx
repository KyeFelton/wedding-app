import { useEffect, useRef, useState } from 'react'
import Magnet from './components/Magnet.jsx'
import Polaroid from './components/Polaroid.jsx'
import Paper from './components/Paper.jsx'
import HandHeart from './components/HandHeart.jsx'
import Modal from './components/Modal.jsx'
import { FAQ, MapEmbed, RSVPForm, OurStory } from './components/modals.jsx'
import us from './assets/us-polaroid.jpg'
import lola from './assets/lola-polaroid.jpg'
import pandaMagnet from './assets/panda-magnet.png'
import sydneyMagnet from './assets/sydney-magnet.png'
import mushroomMagnet from './assets/mushroom-magnet.png'
import catMagnet from './assets/cat-magnet.png'

const modals = {
  rsvp: { title: 'RSVP', description: 'Each guest replies individually. Please respond by 2 April 2027.', body: <RSVPForm /> },
  faq: { title: 'FAQ', body: <FAQ /> },
  story: { title: 'Our story', description: 'Katharine and Kye', body: <OurStory /> },
  map: { title: 'Find us', description: 'Kiln, Ace Hotel, Sydney', body: <MapEmbed /> },
}

export default function App() {
  const [openId, setOpenId] = useState(null)
  const current = openId && modals[openId]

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
        <div className="plate">
          <span className="plate__bg plate__bg--head" aria-hidden="true" />
          <span className="plate__bg plate__bg--tail" aria-hidden="true" />

          {/* Handwriting on the blank note that is part of the door photo */}
          <div className="plate__note">
            <Paper />
          </div>
          <Magnet src={pandaMagnet} label="RSVP" x={655} y={885} size={150} rotate={-6} animation="grow" onClick={() => setOpenId('rsvp')} />

          {/* Everything else is scattered around the note (x / y in photo pixels, 1024 wide) */}
          <Polaroid src={us} alt="Katharine and Kye" caption={<HandHeart />} x={165} y={185} rotate={-5} label="Our story" onClick={() => setOpenId('story')} />
          <Polaroid src={lola} alt="Lola" caption="Lola, our cat" x={575} y={1150} rotate={4} label="Say hi to Lola" onClick={meowAtLola} bubble={meow ? 'Meow' : null} />

          <Magnet src={sydneyMagnet} label="Find us" x={640} y={235} rotate={-7} animation="jerk" onClick={() => setOpenId('map')} />
          <Magnet src={mushroomMagnet} label="FAQ" x={140} y={640} size={140} rotate={-5} animation="glow" onClick={() => setOpenId('faq')} />
          {/* Decorative only: no onClick, so it's static and not clickable */}
          <Magnet src={catMagnet} x={225} y={1190} rotate={5} />

          <span className="plate__grain" aria-hidden="true" />
        </div>
      </div>

      <Modal
        open={!!current}
        onOpenChange={(o) => !o && setOpenId(null)}
        title={current?.title ?? ''}
        description={current?.description}
      >
        {current?.body}
      </Modal>
    </main>
  )
}
