import { useEffect, useState } from 'react'
import { slideSrc } from '../data/content'

/** How long each try may take. A request can hang without ever failing, so it is dropped and sent again. */
const TRY_MS = [6000, 12000, 25000, 60000]
const PAUSE_MS = 1000

const ready = new Map<number, string>()
const loading = new Map<number, Promise<boolean>>()

async function fetchPage(page: number): Promise<boolean> {
  for (const [i, ms] of TRY_MS.entries()) {
    const abort = new AbortController()
    const timer = setTimeout(() => abort.abort(), ms)
    try {
      // Browsers keep requests without credentials on a separate connection, so every other try avoids a stuck one.
      const res = await fetch(slideSrc(page - 1), { signal: abort.signal, credentials: i % 2 ? 'omit' : 'same-origin' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const url = URL.createObjectURL(await res.blob())
      const img = new Image()
      img.src = url
      await img.decode?.().catch(() => {}) // decoded up front, so a turning leaf does not flash
      ready.set(page, url)
      return true
    } catch {
      if (i < TRY_MS.length - 1) await new Promise((r) => setTimeout(r, PAUSE_MS))
    } finally {
      clearTimeout(timer)
    }
  }
  return false
}

/** Loads a brochure page once and keeps it; resolves to false when every try failed (a later call starts again). */
export function loadPage(page: number): Promise<boolean> {
  if (ready.has(page)) return Promise.resolve(true)
  let job = loading.get(page)
  if (!job) {
    job = fetchPage(page).finally(() => loading.delete(page))
    loading.set(page, job)
  }
  return job
}

/** The page's image URL once loaded, and whether loading gave up. */
export function usePageImage(page: number): { src?: string; failed: boolean } {
  const [done, setDone] = useState<{ page: number; ok: boolean }>()
  useEffect(() => {
    if (ready.has(page)) return
    let live = true
    void loadPage(page).then((ok) => live && setDone({ page, ok }))
    return () => {
      live = false
    }
  }, [page])
  return { src: ready.get(page), failed: done?.page === page && !done.ok }
}
