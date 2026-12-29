import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

// three.js needs WebGL, which jsdom lacks; the viewer itself is exercised in the browser.
vi.mock('./views/PanoramaViewer', () => ({
  default: ({ panoId }: { panoId: string }) => <div role="region" aria-label={`viewer ${panoId}`} />,
}))

beforeEach(() => {
  window.localStorage.clear()
})

/** Opens the app, which starts on Home. */
const enterTour = () => render(<App />)

const menu = (name: RegExp) => screen.getByRole('button', { name })

describe('App tour', () => {
  it('opens straight on Home, with no landing video', () => {
    enterTour()
    expect(document.querySelector('video')).toBeNull()
    expect(screen.getByRole('complementary', { name: 'Main menu' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Day View' })).toBeInTheDocument()
  })

  it('has a Back link to the Hiranandani Sands main interface', () => {
    enterTour()
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', 'https://sands-glass-gallery.vercel.app')
  })

  it('switches between Day and Night view and remembers the choice', () => {
    enterTour()
    fireEvent.click(screen.getByRole('button', { name: 'Night View' }))
    expect(screen.getByRole('button', { name: 'Night View' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem('greenz.timeOfDay')).toBe('"night"')
  })

  it('shows the map video on Location, and has no Street View', () => {
    enterTour()
    fireEvent.click(menu(/^location$/i))
    expect(within(screen.getByRole('region', { name: 'Location' })).getByLabelText(/location map/i)).toHaveAttribute('src', '/location/map.mp4')
    expect(screen.queryByRole('button', { name: /street view/i })).toBeNull()
  })

  it('collapses the menu after choosing Amenities and selects a hub', () => {
    enterTour()
    fireEvent.click(menu(/^amenities$/i))
    expect(screen.getByRole('button', { name: 'Expand menu' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Wellness Hub' }))
    expect(screen.getByRole('button', { name: 'Wellness Hub' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('opens the Brochure viewer: pages, page jump, zoom, flip, theme, autoplay and close', () => {
    enterTour()
    fireEvent.click(menu(/^brochure$/i))
    const dialog = screen.getByRole('dialog', { name: 'Brochure' })
    expect(within(dialog).getByRole('img', { name: /page 1 of 55/i })).toBeInTheDocument()
    // the book opens on its cover; clicking the right side turns the page, the left side turns it back
    expect(within(dialog).queryByRole('button', { name: 'Turn page back' })).toBeNull()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Turn page forward' }))
    expect(within(dialog).getByRole('img', { name: /page 2 of 55/i })).toBeInTheDocument()
    expect(dialog.querySelector('.book__leaf')).toHaveClass('is-forward')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Turn page back' }))
    expect(dialog.querySelector('.book__leaf')).toHaveClass('is-backward')
    expect(within(dialog).getByRole('textbox', { name: 'Page number' })).toHaveValue('1')

    fireEvent.click(within(dialog).getByRole('button', { name: 'Next page' }))
    expect(within(dialog).getByRole('textbox', { name: 'Page number' })).toHaveValue('2')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Last page' }))
    expect(within(dialog).getByRole('textbox', { name: 'Page number' })).toHaveValue('55')
    fireEvent.change(within(dialog).getByRole('textbox', { name: 'Page number' }), { target: { value: '10' } })
    fireEvent.keyDown(within(dialog).getByRole('textbox', { name: 'Page number' }), { key: 'Enter' })
    expect(within(dialog).getByRole('button', { name: 'Previous page' })).toBeEnabled()
    expect(within(dialog).getByRole('textbox', { name: 'Page number' })).toHaveValue('10')

    fireEvent.click(within(dialog).getByRole('button', { name: 'Zoom in' }))
    expect(within(dialog).getByText('125%')).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Reset zoom' }))
    expect(within(dialog).getByText('100%')).toBeInTheDocument()

    fireEvent.click(within(dialog).getByRole('button', { name: 'Light theme' }))
    expect(dialog.querySelector('.brochure__panel')).toHaveClass('is-light')

    expect(within(dialog).queryByRole('button', { name: 'Scroll' })).toBeNull()
    expect(within(dialog).getByRole('img', { name: /page 10 of 55/i })).toBeInTheDocument()

    fireEvent.click(within(dialog).getByRole('button', { name: 'Play autoplay' }))
    expect(within(dialog).getByRole('button', { name: 'Pause autoplay' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Pause autoplay' }))

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close brochure' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens a unit type: plan card, room tabs, Types list, fullscreen plan, and returns to the exterior', async () => {
    enterTour()
    fireEvent.click(menu(/^inventory$/i))
    const types = () => screen.getByRole('navigation', { name: 'Types' })
    expect(within(types()).getAllByRole('button').map((b) => b.textContent)).toEqual([
      '3 BHK Townhouse',
      '4 BHK Townhouse',
      '4 BHK Townhouse Premium',
      '5 BHK Semi-Detached Villa',
      '5 BHK Twin Villa',
      'Types',
    ])

    fireEvent.click(within(types()).getByRole('button', { name: '3 BHK Townhouse' }))
    // the menu collapses, the plan card and the room tabs appear, and the list folds to just the Types button
    expect(screen.getByRole('button', { name: 'Expand menu' })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: /3 BHK Townhouse with Maid's Room floor plan/i })).toHaveTextContent('UNIT AREA 2,400 SQ. FT.')
    const rooms = screen.getByRole('navigation', { name: /townhouse with maid's room rooms/i })
    expect(within(rooms).getAllByRole('button').map((b) => b.textContent)).toEqual(['Living & Dining', 'Kitchen', 'Master Bedroom', 'Bedroom 1', 'Bedroom 2', 'Master Bathroom'])
    expect(within(types()).getAllByRole('button').map((b) => b.textContent)).toEqual(['Types'])

    fireEvent.click(within(rooms).getByRole('button', { name: 'Kitchen' }))
    expect(within(rooms).getByRole('button', { name: 'Kitchen' })).toHaveAttribute('aria-current', 'true')

    // fullscreen plan
    fireEvent.click(screen.getByRole('button', { name: 'Fullscreen' }))
    const sheet = screen.getByRole('dialog', { name: /floor plans/i })
    expect(sheet).toBeInTheDocument()
    // hovering a room spot on the enlarged plan names the room; clicking it opens that room
    const spot = within(sheet).getByRole('button', { name: 'Open Master Bathroom' })
    fireEvent.mouseEnter(spot)
    expect(within(spot).getByText('Master Bathroom')).toBeInTheDocument()
    fireEvent.click(spot)
    expect(within(rooms).getByRole('button', { name: 'Master Bathroom' })).toHaveAttribute('aria-current', 'true')
    // closing fades the sheet out first, then removes it
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(sheet).toHaveClass('is-closing')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 2000 })

    // the view cone is placed for the open room and moves when the room changes
    const cone = () => document.querySelector('.plan-card__cone') as HTMLElement | null
    expect(cone()).not.toBeNull()
    const first = cone()!.style.top
    fireEvent.click(within(rooms).getByRole('button', { name: 'Kitchen' }))
    expect(cone()!.style.top).not.toBe(first)

    // switching type updates the card and the tabs
    fireEvent.click(within(types()).getByRole('button', { name: 'Types' }))
    fireEvent.click(within(types()).getByRole('button', { name: '5 BHK Twin Villa' }))
    expect(screen.getByRole('complementary', { name: /5 BHK Twin Villa floor plan/i })).toHaveTextContent('UNIT AREA 3,950 SQ. FT.')
    expect(document.querySelector('.plan-card__loader')).not.toBeNull() // the plan area is loading
    expect(within(screen.getByRole('navigation', { name: /twin villa rooms/i })).getAllByRole('button')).toHaveLength(11)

    // opening the menu and pressing Inventory again goes back to the exterior
    fireEvent.click(screen.getByRole('button', { name: 'Expand menu' }))
    fireEvent.click(menu(/^inventory$/i))
    expect(screen.queryByRole('complementary', { name: /floor plan/i })).toBeNull()
    expect(within(types()).getAllByRole('button')).toHaveLength(6)
  })

  it('opens the 360° view from the right rail', () => {
    enterTour()
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Project' })).getByRole('button', { name: '360° View' }))
    expect(screen.getByTitle('360° tour')).toHaveAttribute('src', expect.stringContaining('Alibaug%20Plots'))
    expect(screen.getByText('Loading 360° Experience')).toBeInTheDocument()
    fireEvent.load(screen.getByTitle('360° tour'))
    expect(screen.queryByText('Loading 360° Experience')).toBeNull()
  })

  it('has Project Info, Walkthrough, Gallery and 360° View on the right instead of the tour controls', () => {
    enterTour()
    const right = screen.getByRole('navigation', { name: 'Project' })
    expect(within(right).getAllByRole('button').map((b) => b.textContent)).toEqual(['Project Info', 'Walkthrough', 'Gallery', '360° View'])

    fireEvent.click(menu(/^project info$/i))
    expect(screen.getByRole('heading', { name: 'Project Overview' })).toBeInTheDocument()
    fireEvent.click(menu(/^walkthrough$/i))
    expect(screen.getByTitle('Walkthrough video')).toBeInTheDocument()

    fireEvent.click(menu(/^gallery$/i))
    expect(screen.getByRole('img', { name: 'Villa Exterior' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }))
    expect(screen.getByRole('img', { name: 'Sports Hub' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(screen.getByRole('img', { name: 'Villa Exterior' })).toBeInTheDocument()
  })

  it('collapses the menu with Escape', () => {
    enterTour()
    fireEvent.click(screen.getByRole('button', { name: 'Expand menu' }))
    expect(screen.getByRole('button', { name: 'Collapse menu' })).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.getByRole('button', { name: 'Expand menu' })).toBeInTheDocument()
  })
})
