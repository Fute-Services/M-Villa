import { useEffect, useState, type CSSProperties } from 'react'
import { BROCHURE_SLIDE_COUNT } from '../data/content'
import { loadPage, usePageImage } from '../lib/pageImage'

/** The first and last pages of the PDF are single covers; every page between is a two-page spread. */
const isCover = (page: number) => page === 1 || page === BROCHURE_SLIDE_COUNT

/** Half of a page image: the front cover is a right-hand leaf and the back cover a left-hand one. */
function Half({ page, side, className = '' }: { page: number; side: 'left' | 'right'; className?: string }) {
  const { src, failed } = usePageImage(page)
  const missing = side === 'left' ? page === 1 : page === BROCHURE_SLIDE_COUNT
  const style: CSSProperties | undefined = missing || !src
    ? undefined
    : { backgroundImage: `url(${src})`, backgroundSize: isCover(page) ? '100% 100%' : '200% 100%', backgroundPosition: side }
  return (
    <div className={`book__half book__half--${side}${missing ? ' is-missing' : ''} ${className}`} style={style}>
      {!missing && !src && <span className="book__status">{failed ? 'This page did not load. Turn the page and come back to try again.' : 'Loading…'}</span>}
    </div>
  )
}

/** The brochure as an open book: changing page turns a leaf over the spine; clicking a side turns towards it. */
export function BrochureBook({ page, zoomed, onTurn }: { page: number; zoomed: boolean; onTurn: (page: number) => void }) {
  const [turn, setTurn] = useState({ from: page, to: page })
  if (turn.to !== page) setTurn({ from: turn.to, to: page })

  // Load the neighbouring pages early so a turning leaf is never blank.
  useEffect(() => {
    for (const n of [page + 1, page - 1, page + 2]) {
      if (n >= 1 && n <= BROCHURE_SLIDE_COUNT) void loadPage(n)
    }
  }, [page])

  const low = Math.min(turn.from, turn.to)
  const high = Math.max(turn.from, turn.to)
  const closed = page === 1 ? ' is-front' : page === BROCHURE_SLIDE_COUNT ? ' is-back' : ''

  return (
    <div className={`brochure__flip${zoomed ? ' is-zoomed' : ''}`}>
      <div className={`book${closed}`}>
        <div className="book__pages" role="img" aria-label={`Brochure page ${page} of ${BROCHURE_SLIDE_COUNT}`}>
          <Half page={low} side="left" />
          <Half page={high} side="right" />
          {low !== high && (
            <div
              key={`${turn.from}-${turn.to}`}
              className={`book__leaf ${turn.to > turn.from ? 'is-forward' : 'is-backward'}`}
              onAnimationEnd={() => setTurn({ from: page, to: page })}
            >
              <Half page={low} side="right" className="book__face" />
              <Half page={high} side="left" className="book__face book__face--back" />
            </div>
          )}
        </div>
        {page > 1 && <button type="button" className="book__turn book__turn--left" aria-label="Turn page back" onClick={() => onTurn(page - 1)} />}
        {page < BROCHURE_SLIDE_COUNT && (
          <button type="button" className="book__turn book__turn--right" aria-label="Turn page forward" onClick={() => onTurn(page + 1)} />
        )}
      </div>
    </div>
  )
}
