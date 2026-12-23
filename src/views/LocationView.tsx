import './LocationView.css'

/** Location: the animated Hiranandani Sands map video on a plain page (same layout as the Coral Reserve site). */
export function LocationView() {
  return (
    <section className="location" aria-label="Location">
      <video src="/location/map.mp4" poster="/location/map-poster.webp" aria-label="Location map of Hiranandani Sands, Alibaug" autoPlay loop muted playsInline controls />
    </section>
  )
}
