// The drawings shown on the project laptops
import { useEffect, useState } from 'react'
import './screens.css'

// Counts up every `ms`. Stays at 0 for people who prefer reduced motion.
function useTick(ms) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setTick(t => t + 1), ms)
    return () => clearInterval(id)
  }, [ms])
  return tick
}

const Top = ({ title, pill }) => <div className="m-top"><span className="m-dot m-ping" /> {title}<span className="m-pill">{pill}</span></div>
const Lines = () => <><i className="m-text" /><i className="m-text short" /></>

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const EVENTS = {
  3: ['Yoga', '#3ddc97'], 9: ['Music night', '#00e5ff'], 12: ['Clean-up', '#ffb454'],
  18: ['Food drive', '#ff4f7a'], 20: ['Music class', '#00e5ff'], 27: ['Sports day', '#3ddc97'],
}
const QUEUE = [[15, 'Book fair', '#b28dff'], [23, 'Tree walk', '#3ddc97'], [30, 'Art camp', '#ffb454']]
const TODAY = 12

function CalendarScreen() {
  const tick = useTick(500)
  const step = tick % 24            // 8 steps per request, 3 requests
  const current = Math.floor(step / 8)
  const approved = step % 8 >= 5
  const events = { ...EVENTS }
  QUEUE.slice(0, current + (approved ? 1 : 0)).forEach(([day, ...event]) => { events[day] = event })
  const [day, name] = QUEUE[current]

  return (
    <>
      <Top title="Community Calendar" pill={`${Object.keys(events).length} events`} />
      <div className="m-cal-body">
        <div className="m-card"><div className="m-cal">
          {DAYS.map(d => <small key={d}>{d}</small>)}
          {Array.from({ length: 35 }, (_, i) => i + 1).map(n => (
            <span key={n} className={n === TODAY ? 'm-today' : n === day && !approved ? 'm-pending' : ''}>
              {n <= 31 && n}
              {events[n] && <em className={events[n][0].startsWith('Music') ? 'm-pop m-match' : 'm-pop'} style={{ background: events[n][1], animationDelay: `${n * 25}ms` }}>{events[n][0]}</em>}
            </span>
          ))}
        </div></div>
        <div className="m-side">
          <div className="m-card"><small>Search events</small><span className="m-select">Music<span className="m-caret" /></span></div>
          <div className="m-card"><small>Category</small><span className="m-select">All ▾</span></div>
          <div className="m-card m-slide" key={name}><small>{approved ? `Added to day ${day}` : 'Awaiting approval'}</small><b>{name}</b><Lines /></div>
          <span className={`m-btn m-go${step % 8 === 4 ? ' m-press' : ''}`}>{approved ? 'Approved ✓' : 'Approve'}</span>
        </div>
      </div>
    </>
  )
}

const ART = [['#ff7a59', '#ffd36e', '#5b2a86', 'Dusk'], ['#0f4c75', '#7be0ff', '#f6f1d1', 'Tide'], ['#1f6f50', '#c8f169', '#0b2e26', 'Grove'], ['#f25f8b', '#ffe3ec', '#5a189a', 'Bloom'], ['#f4a83a', '#fff2cf', '#c1440e', 'Dune'], ['#3a3d98', '#a7b8ff', '#ff9a76', 'Night']]
const QUERY = 'sunset hills'

function GalleryScreen() {
  const tick = useTick(150)
  const step = tick % 80
  const typed = QUERY.slice(0, step)
  const progress = Math.min(100, Math.max(0, step - 30) * 4)
  const spotlight = Math.floor(tick / 12) % ART.length

  return (
    <>
      <Top title="Artworks" pill={progress > 0 && progress < 100 ? `Uploading ${progress}%` : 'Signed in'} />
      <div className="m-find">
        <span className="m-select">{typed || 'Search titles, descriptions, exhibitions'}<span className="m-caret" /></span>
        <span className="m-btn m-go m-upload" style={{ '--done': `${progress}%` }}>{progress === 100 ? 'Uploaded ✓' : 'Upload'}</span>
      </div>
      <div className="m-gal">
        {ART.map(([sky, sun, hill, title], i) => (
          <div className={`m-art${i === spotlight ? ' m-lift' : ''}`} key={sky}>
            <svg viewBox="0 0 60 36" preserveAspectRatio="xMidYMid slice">
              <rect width="60" height="36" fill={sky} />
              {[8, 27, 49].map((x, s) => <circle key={x} className="m-star" style={{ animationDelay: `${(s + i) * 0.4}s` }} cx={x} cy={4 + s * 2} r=".7" fill="#fff" />)}
              <circle className="m-sun" style={{ animationDelay: `-${i}s` }} cx={14 + i * 7} cy={12 + (i % 3) * 3} r={6 + (i % 2) * 3} fill={sun} />
              <path d={`M0 ${26 - (i % 3) * 3}Q15 ${14 + i * 2} 30 26T60 ${20 + (i % 2) * 5}V36H0Z`} fill={hill} />
              <path className="m-wave" d="M-6 32Q18 24 36 31T66 29V36H-6Z" fill={sun} opacity=".45" />
            </svg>
            <small>{title} <span className="m-like">♥ {12 + i * 7 + (i === spotlight ? 1 : 0)}</span></small>
            <Lines />
          </div>
        ))}
      </div>
    </>
  )
}

const POINTS = [[50, 90], [38, 82], [29, 72], [23, 62], [18, 53], [40, 58], [38, 44], [37, 35], [36, 27], [50, 56], [50, 40], [50, 30], [50, 21], [59, 58], [61, 44], [62, 35], [63, 28], [67, 62], [71, 52], [74, 45], [76, 39]]
const BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]]
// Curl per finger, thumb to little finger: 0 is straight, 1 is folded.
const POSES = [['Hello', [0, 0, 0, 0, 0]], ['Peace', [0.8, 0, 0, 1, 1]], ['Yes', [0.6, 1, 1, 1, 1]]]
const HOLD = 40

function HandScreen() {
  const tick = useTick(60)
  const index = Math.floor(tick / HOLD) % POSES.length
  const mix = Math.min(1, (tick % HOLD) / 10)
  const from = POSES[tick < HOLD ? 0 : (index + POSES.length - 1) % POSES.length][1]
  const [word, to] = POSES[index]
  const points = POINTS.map(([x, y], i) => {
    if (i === 0) return [x, y]
    const finger = Math.floor((i - 1) / 4)
    const base = POINTS[finger * 4 + 1]
    const curl = (from[finger] + (to[finger] - from[finger]) * mix) * 0.7
    const sway = Math.sin(tick / 9) * 1.5
    return [x + (base[0] - x) * curl + sway, y + (base[1] - y) * curl]
  })
  const confidence = Math.round(62 + mix * 35 + Math.sin(tick / 3))

  return (
    <>
      <Top title="Sign language" pill="WebRTC · 30 fps" />
      <div className="m-cam">
        <span className="m-rec"><span className="m-blink">●</span> LIVE</span>
        <span className="m-word" key={word}>{word} <small>{confidence}%</small></span>
        <svg viewBox="0 0 100 100" className="m-hand">
          <rect x="12" y="15" width="70" height="80" className="m-box" />
          <line x1="12" x2="82" y1="15" y2="15" className="m-scan" />
          {BONES.map(([a, b]) => <line key={`${a}-${b}`} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} />)}
          {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 2.2 : 1.6} />)}
        </svg>
        <div className="m-stability" />
        <div className="m-meter"><i style={{ width: `${confidence}%` }} /></div>
      </div>
    </>
  )
}

export const SCREENS = {
  calendar: { Screen: CalendarScreen, label: 'Illustration of a month calendar with events and an approval queue' },
  gallery: { Screen: GalleryScreen, label: 'Illustration of an artwork gallery with a search box and an upload button' },
  hand: { Screen: HandScreen, label: 'Illustration of a webcam view tracking the points of a hand' },
}
