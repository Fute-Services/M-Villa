import { afterEach, expect, it, vi } from 'vitest'
import { loadPage } from './pageImage'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const hang = (_: string, init: RequestInit) =>
  new Promise((_, reject) => init.signal!.addEventListener('abort', () => reject(new Error('aborted'))))

it('drops a request that never answers and loads the page on the next try, over another connection', async () => {
  vi.useFakeTimers()
  URL.createObjectURL = () => 'blob:page'
  const fetchMock = vi.fn().mockImplementationOnce(hang).mockResolvedValue({ ok: true, blob: async () => new Blob() })
  vi.stubGlobal('fetch', fetchMock)
  const result = loadPage(7)
  void loadPage(7) // a second caller shares the same request
  await vi.advanceTimersByTimeAsync(7100)
  expect(await result).toBe(true)
  expect(fetchMock.mock.calls.map(([, init]) => init.credentials)).toEqual(['same-origin', 'omit'])
})

it('gives up after four tries, and a later call starts again', async () => {
  vi.useFakeTimers()
  const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 503 })
  vi.stubGlobal('fetch', fetchMock)
  const result = loadPage(8)
  await vi.advanceTimersByTimeAsync(3100)
  expect(await result).toBe(false)
  expect(fetchMock).toHaveBeenCalledTimes(4)
  void loadPage(8)
  expect(fetchMock).toHaveBeenCalledTimes(5)
})
