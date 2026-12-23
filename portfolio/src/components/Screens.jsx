// The drawings shown on the project laptops
const Top = ({ title, pill }) => <div className="m-top"><span className="m-dot" /> {title}<span className="m-pill">{pill}</span></div>
const Lines = () => <><i className="m-text" /><i className="m-text short" /></>

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const EVENTS = {
  3: ['Yoga', '#3ddc97'], 9: ['Music night', '#00e5ff'], 12: ['Clean-up', '#ffb454'],
  18: ['Food drive', '#ff4f7a'], 20: ['Music class', '#00e5ff'], 27: ['Sports day', '#3ddc97'],
}
function CalendarScreen() {
  return (
    <>
      <Top title="Community Calendar" pill="Month view" />
      <div className="m-cal-body">
        <div className="m-card"><div className="m-cal">
          {DAYS.map(d => <small key={d}>{d}</small>)}
          {Array.from({ length: 35 }, (_, i) => i + 1).map(day => (
            <span key={day}>{day <= 31 && day}{EVENTS[day] && <em style={{ background: EVENTS[day][1] }}>{EVENTS[day][0]}</em>}</span>
          ))}
        </div></div>
        <div className="m-side">
          <div className="m-card"><small>Search events</small><span className="m-select">Music</span></div>
          <div className="m-card"><small>Category</small><span className="m-select">All ▾</span></div>
          <div className="m-card"><small>Awaiting approval</small><b>Book fair</b><Lines /></div>
          <span className="m-btn m-go">Approve</span>
        </div>
      </div>
    </>
  )
}

const ART = [['#ff7a59', '#ffd36e', '#5b2a86'], ['#0f4c75', '#7be0ff', '#f6f1d1'], ['#1f6f50', '#c8f169', '#0b2e26'], ['#f25f8b', '#ffe3ec', '#5a189a'], ['#f4a83a', '#fff2cf', '#c1440e'], ['#3a3d98', '#a7b8ff', '#ff9a76']]
function GalleryScreen() {
  return (
    <>
      <Top title="Artworks" pill="Signed in" />
      <div className="m-find"><span className="m-select">Search titles, descriptions, exhibitions</span><span className="m-btn m-go">Upload</span></div>
      <div className="m-gal">
        {ART.map(([sky, sun, hill], i) => (
          <div className="m-art" key={sky}>
            <svg viewBox="0 0 60 36" preserveAspectRatio="xMidYMid slice">
              <rect width="60" height="36" fill={sky} />
              <circle cx={14 + i * 7} cy={12 + (i % 3) * 3} r={6 + (i % 2) * 3} fill={sun} />
              <path d={`M0 ${26 - (i % 3) * 3}Q15 ${14 + i * 2} 30 26T60 ${20 + (i % 2) * 5}V36H0Z`} fill={hill} />
              <path d="M0 32Q20 24 36 31T60 29V36H0Z" fill={sun} opacity=".45" />
            </svg>
            <Lines />
          </div>
        ))}
      </div>
    </>
  )
}

const POINTS = [[50, 90], [38, 82], [29, 72], [23, 62], [18, 53], [40, 58], [38, 44], [37, 35], [36, 27], [50, 56], [50, 40], [50, 30], [50, 21], [59, 58], [61, 44], [62, 35], [63, 28], [67, 62], [71, 52], [74, 45], [76, 39]]
const BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]]
function HandScreen() {
  return (
    <>
      <Top title="Sign language" pill="WebRTC" />
      <div className="m-cam">
        <span className="m-rec">● LIVE</span>
        <svg viewBox="0 0 100 100" className="m-hand">
          <rect x="12" y="15" width="70" height="80" className="m-box" />
          {BONES.map(([a, b]) => <line key={`${a}-${b}`} x1={POINTS[a][0]} y1={POINTS[a][1]} x2={POINTS[b][0]} y2={POINTS[b][1]} />)}
          {POINTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />)}
        </svg>
        <div className="m-stability" />
      </div>
    </>
  )
}

export const SCREENS = {
  calendar: { Screen: CalendarScreen, label: 'Illustration of a month calendar with events and an approval queue' },
  gallery: { Screen: GalleryScreen, label: 'Illustration of an artwork gallery with a search box and an upload button' },
  hand: { Screen: HandScreen, label: 'Illustration of a webcam view tracking the points of a hand' },
}
