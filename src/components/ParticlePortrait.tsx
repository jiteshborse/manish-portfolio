import { useEffect, useRef } from 'react'

interface Particle {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  dark: boolean
}

interface ParticlePortraitProps {
  src: string
  alt: string
  bouncing?: boolean
  onClick?: () => void
}

export function ParticlePortrait({
  src,
  alt,
  bouncing = false,
  onClick,
}: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size = 260
    canvas.width = size
    canvas.height = size

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let particles: Particle[] = []
    let rafId = 0
    let disposed = false

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = src

    img.onload = () => {
      if (disposed) return

      const off = document.createElement('canvas')
      off.width = size
      off.height = size
      const offCtx = off.getContext('2d')
      if (!offCtx) return

      offCtx.fillStyle = '#ffffff'
      offCtx.fillRect(0, 0, size, size)
      offCtx.drawImage(img, 0, 0, size, size)
      const data = offCtx.getImageData(0, 0, size, size).data

      const gap = 4
      particles = []
      for (let y = 2; y < size; y += gap) {
        for (let x = 2; x < size; x += gap) {
          const i = (y * size + x) * 4
          const r = data[i] ?? 255
          const g = data[i + 1] ?? 255
          const b = data[i + 2] ?? 255
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
          // Sample dark ink strokes onto a crisp dark portrait backing
          if (lum < 0.85) {
            const darkness = 1 - lum
            particles.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: 1.05 + darkness * 1.15,
              alpha: 0.25 + darkness * 0.75,
              dark: darkness > 0.5,
            })
          }
        }
      }

      const render = () => {
        if (disposed) return
        ctx.fillStyle = '#141312'
        ctx.fillRect(0, 0, size, size)

        const ptr = pointerRef.current
        const radius = 44

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]!
          if (!prefersReducedMotion && ptr.active) {
            const dx = p.x - ptr.x
            const dy = p.y - ptr.y
            const dist = Math.hypot(dx, dy)
            if (dist < radius && dist > 0.01) {
              const force = ((radius - dist) / radius) * 5.2
              p.vx += (dx / dist) * force
              p.vy += (dy / dist) * force
            }
          }

          p.vx += (p.ox - p.x) * 0.14
          p.vy += (p.oy - p.y) * 0.14
          p.vx *= 0.78
          p.vy *= 0.78
          p.x += p.vx
          p.y += p.vy

          ctx.fillStyle = p.dark
            ? `rgba(244, 240, 232, ${p.alpha})`
            : `rgba(182, 176, 166, ${p.alpha * 0.82})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        }

        if (!prefersReducedMotion) {
          rafId = requestAnimationFrame(render)
        }
      }

      render()
    }

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
    }
  }, [src])

  function updatePointer(clientX: number, clientY: number) {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    pointerRef.current = {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
      active: true,
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={alt}
      title="Hover to scatter particles or click to say hi"
      className={`group relative h-[108px] w-[108px] cursor-crosshair overflow-hidden rounded-[14px] border-[3px] border-[var(--paper)] bg-[#141312] shadow-lg transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:h-[132px] sm:w-[132px] ${
        bouncing ? 'talk-bounce' : ''
      }`}
    >
      <canvas
        ref={canvasRef}
        onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
        onMouseLeave={() => {
          pointerRef.current.active = false
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0]
          if (touch) updatePointer(touch.clientX, touch.clientY)
        }}
        onTouchEnd={() => {
          pointerRef.current.active = false
        }}
        className="block h-full w-full"
      />
    </button>
  )
}
