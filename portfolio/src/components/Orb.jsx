import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../hooks.js'
import { FRAGMENT, VERTEX } from './orbShader.js'
import { HEIGHT, WIDTH, landPixels } from './landMask.js'

// Spin speed in radians per second.
const SPIN = 0.15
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

// Spinning dotted Earth that turns, tilts and glows with the pointer.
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
    const [size, centre, spin, tone, tilt, hover, strength, clock] =
      ['r', 'm', 't', 'l', 'q', 'h', 'a', 'k'].map(n => gl.getUniformLocation(program, n))
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, WIDTH, HEIGHT, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, landPixels())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    let onScreen = true, frame = 0, last = 0
    const target = { x: 0, y: 0, a: 0 }
    const current = { x: 0, y: 0, a: 0 }

    const draw = now => {
      frame = 0
      if (still || now - last > 30) {
        const k = 1 - Math.exp(-Math.min(now - last, 100) / EASE)
        current.x += (target.x - current.x) * k
        current.y += (target.y - current.y) * k
        current.a += (target.a - current.a) * k
        last = now
        const { width: w, height: h } = canvas
        const narrow = w < h
        gl.viewport(0, 0, w, h)
        gl.uniform2f(size, w, h * (narrow ? 0.62 : 1))
        gl.uniform2f(centre, w * (narrow ? 0.62 : 0.71), h * (narrow ? 0.4 : 0.5))
        gl.uniform2f(tilt, current.x, current.y)
        gl.uniform2f(hover, (current.x + 1) / 2 * w, (current.y + 1) / 2 * h)
        gl.uniform1f(strength, current.a)
        gl.uniform1f(clock, still ? 2 : (now / 1000) % (200 * Math.PI))
        // Start facing India, then spin eastward.
        gl.uniform1f(spin, (1.4 - (still ? 0 : now / 1000 * SPIN)) % (2 * Math.PI))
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
      target.a = 1
    }
    const rest = () => { target.x = 0; target.y = 0; target.a = 0 }
    const root = document.documentElement
    if (!still) {
      // Listen on window so content layered over the orb doesn't block it.
      window.addEventListener('pointermove', follow, { passive: true })
      root.addEventListener('pointerleave', rest)
      window.addEventListener('pointercancel', rest)
    }

    const resize = new ResizeObserver(([{ contentRect: box }]) => {
      const scale = Math.min(window.devicePixelRatio || 1, 1400 / Math.max(box.width, box.height))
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
      gl.deleteTexture(texture)
      gl.deleteProgram(program)
    }
  }, [])

  useEffect(() => { lightRef.current = light; redraw.current() }, [light])

  return <div className={`sphere${ready ? ' ready' : ''}`}><canvas ref={canvasRef} aria-hidden="true" /></div>
}
