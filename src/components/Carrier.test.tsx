import { render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Carrier } from './Carrier'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('draws the keyed signal seven seconds apart and responds to a nearby pointer', () => {
  const lineTo = vi.fn()
  const stroke = vi.fn()
  const noop = () => {}
  const ctx = { lineTo, stroke, setTransform: noop, clearRect: noop, beginPath: noop,
    arc: noop, fill: noop, moveTo: noop, fillRect: noop }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0,0,800,200))
  vi.spyOn(performance, 'now').mockReturnValue(0)
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  let frame!: FrameRequestCallback
  vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => { frame = fn; return 1 })
  render(<Carrier />)
  frame(4300)
  const points = () => lineTo.mock.calls.map(([x,y]) => [x.toFixed(5), y.toFixed(5)])
  const first = points()
  expect(stroke).toHaveBeenCalledTimes(2)
  lineTo.mockClear()
  frame(11300)
  expect(points()).toEqual(first)
  lineTo.mockClear()
  frame(14000)
  expect(lineTo.mock.calls.every(([,y]) => y === 100)).toBe(true)
  window.dispatchEvent(new MouseEvent('pointermove', {clientX:400, clientY:100}))
  frame(14016)
  expect(lineTo.mock.calls.some(([,y]) => Math.abs(y - 100) > 1)).toBe(true)
})
