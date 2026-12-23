import { useEffect, useState } from 'react'
import Polaroid from './Polaroid.jsx'

// x and y mark the tail tip as percentages of the cropped photo from the top left.
// side places the text left, right, above or below the tip. rotate tilts it clockwise
// in degrees around the tip. Omit bubble for a silent photo.
const photoDetails = {
  'lola-1.jpeg': { alt: 'Lola wearing a red bandana' },
  'lola-4.jpeg': {
    alt: 'Lola sitting with one back leg in the air',
    bubble: { text: 'Strike a pose', x: 55, y: 48, side: 'left', rotate: -6 },
  },
  'lola-3.jpeg': { alt: 'Lola lying upside down with her tongue out' },
  'lola-2.jpeg': {
    alt: 'Lola calling for food by her bowl',
    bubble: { text: 'Give me food!', x: 46, y: 32, side: 'right', rotate: -10 },
  },
  'lola-5.jpeg': { alt: 'Lola peeking out of her carrier' },
  'lola-6.jpeg': { alt: 'Lola sunbathing in her window hammock' },
  'lola-7.jpeg': {
    alt: 'Lola enjoying a brush under her chin', objectPosition: 'top',
    bubble: { text: 'Purr', x: 30, y: 51, side: 'right', rotate: 6 },
  },
  'lola-8.jpeg': { alt: 'Lola stretched out on the bed', objectPosition: 'left' },
  'lola-9.jpeg': { alt: 'Lola posing for a family selfie' },
  'lola-10.jpeg': { alt: 'Lola sitting alert on the bed' },
  'lola-11.jpeg': { alt: 'Lola curled up beside Katharine' },
  'lola-12.jpeg': { alt: 'Lola asleep on a green jumper', objectPosition: 'left' },
  'lola-13.jpeg': {
    alt: 'Lola looking up with wide eyes', objectPosition: 'top',
    bubble: { text: 'Food?', x: 44, y: 54, side: 'left', rotate: 5 },
  },
  'lola-14.jpeg': {
    alt: 'Lola peeking around a corner',
    bubble: { text: 'Someone say food?', x: 46, y: 61, side: 'below', rotate: -7 },
  },
  'lola-15.jpeg': {
    alt: 'Lola perched behind Katharine on the sofa',
    bubble: { text: 'She wasn\'t feeding me', x: 57, y: 39, side: 'below', rotate: -8 },
  },
  'lola-16.jpeg': { alt: 'Lola resting her chin on a shelf', objectPosition: 'top' },
  'lola-17.jpeg': {
    alt: 'Lola tucked under the covers with Katharine',
    bubble: { text: 'She\'s with me', x: 34, y: 68, side: 'right', rotate: -3 },
  },
  'lola-18.jpeg': {
    alt: 'Lola waiting by her bowls', objectPosition: 'bottom',
    bubble: { text: 'I\'ve been waiting for you...', x: 46, y: 53, side: 'below', rotate: -5 },
  },
  'lola-19.jpeg': { alt: 'Lola sitting on Katharine’s lap while she plays a game' },
  'lola-20.jpeg': { alt: 'Lola modelling a strawberry hat in the mirror', objectPosition: 'top' },
  'lola-21.jpeg': { alt: 'Close-up of Lola’s green eyes', objectPosition: 'top' },
  'lola-22.jpeg': {
    alt: 'Lola asleep with her tongue out',
    bubble: { text: 'Zzz…', x: 59, y: 54, side: 'left', rotate: 8 },
  },
  'lola-23.jpeg': {
    alt: 'Lola peering out from under her strawberry hat',
    bubble: { text: 'Why do I have to wear this?', x: 51, y: 73, side: 'below', rotate: -5 },
  },
}

const images = import.meta.glob('../assets/slideshow/lola-slideshow/lola-*.jpeg', {
  eager: true,
  import: 'default',
})
const photos = Object.entries(images)
  .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
  .map(([path, src]) => ({ src, ...photoDetails[path.split('/').pop()] }))

export default function LolaPolaroid({ x, y, rotate }) {
  const [index, setIndex] = useState(0)
  const [bubble, setBubble] = useState(null)
  const photo = photos[index]

  // The visible image loads the first photo. Fetch the rest behind the page content.
  useEffect(() => {
    for (const { src } of photos.slice(1)) {
      const image = new Image()
      image.fetchPriority = 'low'
      image.src = src
    }
  }, [])

  useEffect(() => {
    if (!bubble) return
    const timer = setTimeout(() => setBubble(null), 2500)
    return () => clearTimeout(timer)
  }, [bubble])

  function nextPhoto() {
    setBubble(null)
    setIndex(i => (i + 1) % photos.length)
  }

  return (
    <Polaroid
      x={x} y={y} rotate={rotate}
      className="polaroid--lola"
      caption="lola"
      src={photo.src}
      alt={photo.alt ?? 'Lola'}
      objectPosition={photo.objectPosition}
      label="Show next photo of Lola"
      onClick={nextPhoto}
      onLoad={() => setBubble(photo.bubble ?? null)}
      bubble={bubble}
    />
  )
}
