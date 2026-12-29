import { useEffect } from 'react'
import { INFO_ITEMS, MENU_ITEMS, SANDS_URL, type MenuItem } from '../data/content'
import type { SceneId } from '../scenes'
import { Icon, type IconName } from './Icon'
import './SideMenu.css'

const LIGHT_SCENES: SceneId[] = ['location', 'project-info', 'walkthrough']

interface Props {
  scene: SceneId
  /** Only matters on narrow screens, where the rails are hidden until the logo chip opens them. */
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (scene: SceneId) => void
}

function RailButton({ icon, label, current, onClick }: { icon: IconName; label: string; current?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`rail-button${current ? ' is-current' : ''}`} aria-current={current ? 'page' : undefined} onClick={onClick}>
      <span className="rail-button__icon">
        <Icon name={icon} size={20} outline />
      </span>
      <span>{label}</span>
    </button>
  )
}

/** Hiranandani Sands look: navigation rail on the left, project pages on the right, project name in the top-left corner. */
export function SideMenu({ scene, open, onOpenChange, onNavigate }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) onOpenChange(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  const navButton = (item: MenuItem) => (
    <RailButton key={item.id} icon={item.icon} label={item.label} current={item.scene === scene} onClick={() => onNavigate(item.scene)} />
  )
  // The brochure fills the space between the rails and the 360° tour has its compass in this corner; some pages are light.
  const nameState = scene === 'brochure' ? ' is-covered' : scene === '360' ? ' is-covered is-tour' : LIGHT_SCENES.includes(scene) ? ' is-on-light' : ''

  return (
    <aside className={`side-menu${open ? ' is-open' : ''}`} aria-label="Main menu">
      <div className={`logo-chip${nameState}`}>
        <p className="project-name">
          Hiranandani Villa
          <small>Alibaug</small>
        </p>
        <button
          type="button"
          className="side-menu__toggle"
          aria-label={open ? 'Collapse menu' : 'Expand menu'}
          aria-expanded={open}
          onClick={() => onOpenChange(!open)}
        >
          <Icon name={open ? 'chevronUp' : 'chevronDown'} size={22} outline />
        </button>
      </div>

      {/* The brochure has its own close button in this corner. */}
      {scene !== 'brochure' && (
        <a className="main-page-link" href={SANDS_URL} aria-label="Back to Home">
          <Icon name="back" size={18} />
          <span>Back to Home</span>
        </a>
      )}

      <div className="rail rail--left">
        <nav className="rail__group" aria-label="Tour">
          {MENU_ITEMS.map(navButton)}
        </nav>
      </div>

      <div className="rail rail--right">
        <nav className="rail__group" aria-label="Project">
          {INFO_ITEMS.map(navButton)}
        </nav>
      </div>
    </aside>
  )
}
