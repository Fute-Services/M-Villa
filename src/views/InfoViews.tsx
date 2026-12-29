import { useState } from 'react'
import { FLAT_FILES, flatFile } from '../data/panoramas'
import { Icon } from '../components/Icon'
import './LocationView.css'
import './InfoViews.css'

const OVERVIEW = [
  { title: 'Nature at Its Core', points: ['3+ km of Coastline', '100+ Acres of Wetlands', '27+ Acres of Reserve Forest'] },
  { title: 'Life by the Water', points: ['Private Jetty', 'Yacht Club', 'Water Sports Arena'] },
  { title: 'Destination Living', points: ['5-Star Hospitality', 'Retail & Dining Experiences', 'Entertainment & Recreation'] },
]

/** Text and layout follow the Project Info page of the Coral Reserve site. */
export function ProjectInfoView() {
  return (
    <section className="project-info" aria-label="Project Info">
      <div className="project-info__text">
        <h1>Project Overview</h1>
        <h2>A destination beyond the ordinary</h2>
        <p>
          Hiranandani Sands is a destination-led coastal township that brings together nature, hospitality, recreation
          and residences to create a unique lifestyle experience in Alibaug.
        </p>
        {OVERVIEW.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <img src={FLAT_FILES.masterplanDay} alt="Aerial view of the villas" draggable={false} />
    </section>
  )
}

/** The walkthrough film used on the Coral Reserve site. */
const WALKTHROUGH_URL = 'https://player.vimeo.com/video/1206030348?h=abb706b8ad&autoplay=1&loop=1&muted=1&dnt=1'

export function WalkthroughView() {
  return (
    <section className="location" aria-label="Walkthrough">
      <iframe src={WALKTHROUGH_URL} title="Walkthrough video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
    </section>
  )
}

/** The 360° tour used on the Coral Reserve site. */
const TOUR_360_URL = 'https://futeservices.com/26-27/Hiranadani/Alibaug%20Plots/index.html'

export function View360() {
  const [loaded, setLoaded] = useState(false)
  return (
    <section className="view-360" aria-label="360° view">
      <iframe
        src={TOUR_360_URL}
        title="360° tour"
        allow="fullscreen; accelerometer; gyroscope; magnetometer; xr-spatial-tracking; autoplay"
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
      {!loaded && (
        <div className="view-360__loading" role="status">
          Loading 360° Experience
        </div>
      )}
    </section>
  )
}

const GALLERY = [
  { label: 'Villa Exterior', src: FLAT_FILES.inventory },
  { label: 'Aerial View', src: FLAT_FILES.masterplanDay },
  { label: 'Aerial View at Night', src: FLAT_FILES.masterplanNight },
  { label: 'Amenities', src: FLAT_FILES.amenities },
  { label: 'Beach Hub', src: flatFile('beach') },
  { label: 'Sports Hub', src: flatFile('sport') },
]

export function GalleryView() {
  const [index, setIndex] = useState(0)
  const { label, src } = GALLERY[index]
  const step = (by: number) => setIndex((index + by + GALLERY.length) % GALLERY.length)
  return (
    <section className="gallery" aria-label="Gallery">
      <img key={src} src={src} alt={label} draggable={false} />
      <div className="gallery__bar">
        <p aria-live="polite">{label}</p>
        <button type="button" aria-label="Previous image" onClick={() => step(-1)}>
          <Icon name="chevronLeft" size={20} outline />
        </button>
        <button type="button" aria-label="Next image" onClick={() => step(1)}>
          <Icon name="chevronLeft" size={20} outline className="flip" />
        </button>
      </div>
    </section>
  )
}
