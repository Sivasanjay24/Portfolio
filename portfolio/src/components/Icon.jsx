import { FILLED, OUTLINE } from '../icons.js'

export default function Icon({ name, size = 20 }) {
  const outline = OUTLINE[name]
  const paint = outline
    ? { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }
    : { fill: 'currentColor' }
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...paint}><path d={outline || FILLED[name]} /></svg>
}
