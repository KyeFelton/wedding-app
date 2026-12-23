// The invite printed on the fridge note.
export default function Paper() {
  return (
    <article className="paper">
      <h1 className="paper__names">Katharine &amp; Kye</h1>
      <p className="paper__date">
        <span aria-hidden="true">02 . 10 . 2027</span>
        <span className="sr-only">2 October 2027</span>
      </p>
      <p className="paper__venue">Ace Hotel</p>
      <p className="paper__save">Please save the date</p>
    </article>
  )
}
