import { useEffect } from 'react'
import { MENU_ITEMS, SANDS_URL, type MenuItem } from '../data/content'
import type { SceneId } from '../scenes'
import { Icon, type IconName } from './Icon'
import './SideMenu.css'

interface Props {
  scene: SceneId
  /** Only matters on narrow screens, where the rails are hidden until the logo chip opens them. */
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (scene: SceneId) => void
  onToggleTimeOfDay: () => void
  onGuide: () => void
}

function RailButton({ icon, label, current, onClick }: { icon: IconName; label: string; current?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`rail-button${current ? ' is-current' : ''}`} aria-current={current ? 'page' : undefined} onClick={onClick}>
      <span className="rail-button__icon">
        <Icon name={icon} size={20} />
      </span>
      <span>{label}</span>
    </button>
  )
}

/** Coral Reserve layout: navigation rail and Back on the left, tour tools on the right, logo in the corner. */
export function SideMenu({ scene, open, onOpenChange, onNavigate, onToggleTimeOfDay, onGuide }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) onOpenChange(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.()
  }

  const navButton = (item: MenuItem) => (
    <RailButton key={item.id} icon={item.icon} label={item.label} current={item.scene === scene} onClick={() => onNavigate(item.scene)} />
  )
  // The location and brochure panels fill the space between the rails, so the logo would stick out behind them.
  const logoCovered = scene === 'location' || scene === 'brochure'

  return (
    <aside className={`side-menu${open ? ' is-open' : ''}`} aria-label="Main menu">
      <div className={`logo-chip${logoCovered ? ' is-covered' : ''}`}>
        <img className="logo" src="/brand/hiranandani-logo.webp" alt="Hiranandani Communities" draggable={false} />
        <button
          type="button"
          className="side-menu__toggle"
          aria-label={open ? 'Collapse menu' : 'Expand menu'}
          aria-expanded={open}
          onClick={() => onOpenChange(!open)}
        >
          <Icon name={open ? 'chevronUp' : 'chevronDown'} size={22} />
        </button>
      </div>

      <div className="rail rail--left">
        <nav className="rail__group" aria-label="Tour">
          {MENU_ITEMS.filter((item) => item.scene !== 'brochure').map(navButton)}
        </nav>
        <div className="rail__group">{MENU_ITEMS.filter((item) => item.scene === 'brochure').map(navButton)}</div>
        <a className="rail__back" href={SANDS_URL} aria-label="Back to Hiranandani Sands" title="Back to Hiranandani Sands">
          <Icon name="back" size={20} />
        </a>
      </div>

      <div className="rail rail--right">
        <div className="rail__group" role="group" aria-label="Tour controls">
          <RailButton icon="sun" label="Day / Night" onClick={onToggleTimeOfDay} />
          <RailButton icon="guide" label="Guided session" onClick={onGuide} />
          <RailButton icon="expand" label="Full Screen" onClick={toggleFullscreen} />
        </div>
      </div>
    </aside>
  )
}
