import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../hooks.js'
import { FRAGMENT, VERTEX } from './orbShader.js'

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

// Glossy animated orb. It pauses off screen and holds still for reduced motion.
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

    const draw = now => {
      frame = 0
      if (still || now - last > 30) {
        last = now
        const { width: w, height: h } = canvas
        const narrow = w < h
        gl.viewport(0, 0, w, h)
        gl.uniform2f(size, w, h * (narrow ? 0.62 : 1))
        gl.uniform2f(centre, w * (narrow ? 0.62 : 0.71), h * (narrow ? 0.4 : 0.5))
        gl.uniform1f(time, still ? 2 : now / 1000)
        gl.uniform1f(tone, lightRef.current ? 1 : 0)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      }
      if (onScreen && !still) wake()
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw) }
    redraw.current = wake

    const resize = new ResizeObserver(([{ contentRect: box }]) => {
      const scale = Math.min(1, 900 / Math.max(box.width, box.height))
      canvas.width = box.width * scale
      canvas.height = box.height * scale
      wake()
    })
    resize.observe(canvas.parentElement)
    const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; if (onScreen) wake() })
    visibility.observe(canvas)
    setReady(true)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      redraw.current = () => {}
      gl.deleteProgram(program)
    }
  }, [])

  useEffect(() => { lightRef.current = light; redraw.current() }, [light])

  return <div className={`sphere${ready ? ' ready' : ''}`}><canvas ref={canvasRef} aria-hidden="true" /></div>
}
