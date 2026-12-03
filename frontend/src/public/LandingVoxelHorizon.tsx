import { useEffect, useRef } from 'react'

export function LandingVoxelHorizon() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    let raf = 0
    let visible = true
    let width = 1
    let height = 1
    let dpr = 1
    let time = 0
    let last = 0

    const resize = () => {
      width = Math.max(1, container.clientWidth)
      height = Math.max(1, container.clientHeight)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)
      const cols = Math.max(26, Math.min(54, Math.floor(width / 26)))
      const rows = 9
      const gap = width / cols
      const voxelBase = Math.max(5, Math.min(11, gap * 0.42))

      for (let row = 0; row < rows; row++) {
        const depth = row / (rows - 1)
        const baseY = height * (0.48 + depth * 0.46)
        const archStrength = height * (0.28 - depth * 0.08)
        const waveAmp = height * (0.045 + depth * 0.03)

        for (let col = 0; col <= cols; col++) {
          const nx = col / cols
          const xNorm = nx * 2 - 1
          const horizonCurve = (1 - xNorm * xNorm) * archStrength
          const seaWave =
            Math.sin(nx * Math.PI * 3.2 - time * 1.15 + row * 0.55) * waveAmp +
            Math.cos(nx * Math.PI * 5.4 + time * 0.8 - row * 0.4) *
              (waveAmp * 0.45)

          const cx = nx * width
          const cy = baseY - horizonCurve + seaWave

          const edgeAlpha = 1 - Math.pow(Math.abs(xNorm), 2.4)
          const rowAlpha = 0.22 + (1 - depth) * 0.6
          const alpha = Math.max(0, Math.min(1, edgeAlpha * rowAlpha))
          if (alpha < 0.03) continue

          const size = voxelBase * (0.72 + (1 - depth) * 0.38)
          const highlight =
            Math.sin(nx * Math.PI * 3.2 - time * 1.15 + row * 0.55) > 0.45

          ctx.fillStyle = highlight
            ? `rgba(125, 211, 252, ${alpha * 0.85})`
            : `rgba(56, 189, 248, ${alpha * 0.42})`

          ctx.fillRect(
            Math.round(cx - size / 2),
            Math.round(cy - size / 2),
            Math.max(2, Math.round(size)),
            Math.max(2, Math.round(size))
          )
        }
      }
    }

    const tick = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      if (!reduceMotion) time += dt
      drawFrame()
      if (!reduceMotion) {
        raf = requestAnimationFrame(tick)
      }
    }

    const wake = () => {
      if (reduceMotion) {
        drawFrame()
        return
      }
      if (!raf && visible && !document.hidden) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }

    const ro = new ResizeObserver(() => {
      resize()
      drawFrame()
    })
    ro.observe(container)

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      if (visible) wake()
    })
    io.observe(container)

    const onVisibility = () => {
      if (!document.hidden) wake()
    }
    document.addEventListener('visibilitychange', onVisibility)

    resize()
    wake()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none relative h-40 w-full overflow-hidden sm:h-52"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background via-background/70 to-transparent" />
    </div>
  )
}
