import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../hooks.js'
import { FRAGMENT, VERTEX } from './orbShader.js'

// How far the orb drifts toward the pointer, as a fraction of canvas size.
const PULL = 0.06
// Easing time constant in ms. Higher feels heavier.
const EASE = 180

function createProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.bindAttribLocation(program, 0, 'p')
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

// Glossy animated orb that leans toward the pointer.
// It pauses off screen and holds still for reduced motion.
export default function Orb({ light }) {
  const canvasRef = useRef(null)
  const lightRef = useRef(light)
  const redraw = useRef(() => {})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl')
    const program = gl && createProgram(gl)
    if (!program) return
    const still = reducedMotion()
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const [size, centre, time, tone] = ['r', 'm', 't', 'l'].map(n => gl.getUniformLocation(program, n))
    let onScreen = true, frame = 0, last = 0
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const draw = now => {
      frame = 0
      if (still || now - last > 30) {
        const k = 1 - Math.exp(-Math.min(now - last, 100) / EASE)
        current.x += (target.x - current.x) * k
        current.y += (target.y - current.y) * k
        last = now
        const { width: w, height: h } = canvas
        const narrow = w < h
        gl.viewport(0, 0, w, h)
        gl.uniform2f(size, w, h * (narrow ? 0.62 : 1))
        gl.uniform2f(
          centre,
          w * ((narrow ? 0.62 : 0.71) + current.x * PULL),
          h * ((narrow ? 0.4 : 0.5) + current.y * PULL),
        )
        gl.uniform1f(time, still ? 2 : now / 1000)
        gl.uniform1f(tone, lightRef.current ? 1 : 0)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      }
      if (onScreen && !still) wake()
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw) }
    // Resizes and theme changes skip the frame throttle.
    const invalidate = () => { last = -Infinity; wake() }
    redraw.current = invalidate

    const clamp = v => Math.max(-1, Math.min(1, v))
    const follow = e => {
      if (!onScreen) return
      const box = canvas.getBoundingClientRect()
      if (!box.width || !box.height) return
      target.x = clamp((e.clientX - box.left) / box.width * 2 - 1)
      // WebGL's y axis points up, the browser's points down.
      target.y = clamp(1 - (e.clientY - box.top) / box.height * 2)
    }
    const rest = () => { target.x = 0; target.y = 0 }
    const root = document.documentElement
    if (!still) {
      // Listen on window so content layered over the orb doesn't block it.
      window.addEventListener('pointermove', follow, { passive: true })
      root.addEventListener('pointerleave', rest)
      window.addEventListener('pointercancel', rest)
    }

    const resize = new ResizeObserver(([{ contentRect: box }]) => {
      const scale = Math.min(1, 900 / Math.max(box.width, box.height))
      canvas.width = box.width * scale
      canvas.height = box.height * scale
      invalidate()
    })
    resize.observe(canvas.parentElement)
    const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; if (onScreen) wake() })
    visibility.observe(canvas)
    setReady(true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', follow)
      root.removeEventListener('pointerleave', rest)
      window.removeEventListener('pointercancel', rest)
      resize.disconnect()
      visibility.disconnect()
      redraw.current = () => {}
      gl.deleteProgram(program)
    }
  }, [])

  useEffect(() => { lightRef.current = light; redraw.current() }, [light])

  return <div className={`sphere${ready ? ' ready' : ''}`}><canvas ref={canvasRef} aria-hidden="true" /></div>
}
