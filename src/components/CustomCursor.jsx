import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let ringX = 0, ringY = 0
    let mouseX = 0, mouseY = 0

    const move = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`
      }
    }

    const handleOver = (e) => {
      const isInteractive = e.target.closest('a, button, [data-cursor-hover]')
      if (ringRef.current) {
        ringRef.current.style.transform += isInteractive ? '' : ''
        ringRef.current.style.width = isInteractive ? '52px' : '32px'
        ringRef.current.style.height = isInteractive ? '52px' : '32px'
        ringRef.current.style.borderColor = isInteractive ? '#00F5FF' : 'rgba(145,94,255,0.6)'
      }
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', handleOver)
    const raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', handleOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#00F5FF',
          pointerEvents: 'none',
          zIndex: 9999,
          marginLeft: '-3px',
          marginTop: '-3px',
          transition: 'transform 0.05s linear',
        }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: '1px solid rgba(145,94,255,0.6)',
          pointerEvents: 'none',
          zIndex: 9998,
          marginLeft: '-16px',
          marginTop: '-16px',
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease',
        }}
      />
    </>
  )
}
