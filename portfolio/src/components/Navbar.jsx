import { useEffect, useState } from 'react'
import { social } from '../data.js'
import Icon from './Icon.jsx'

const LINKS = [['Projects', '#project-1'], ['Details', '#details'], ['Skills', '#skills'], ['Contact', '#contact']]

const SocialLinks = ({ className }) => (
  <div className={className}>
    {social.map(s => <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}><Icon name={s.icon} /></a>)}
  </div>
)

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [])
  return (
    <>
      <header className="navbar">
        <a className="logo" href="#intro" aria-label="Home">
          <svg viewBox="0 0 48 32" className="monogram" fill="currentColor" aria-hidden="true">
  <path
    transform="translate(9.8 0) skewX(-23)"
    d="M8 2H34V9H15V12.5H34V30H8V23H27V19.5H8Z"
  />
</svg>
        </a>
        <nav className="nav-links" aria-label="Main">{LINKS.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <SocialLinks className="nav-icons" />
      </header>
      <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Switch colour theme">
        <Icon name={theme === 'light' ? 'sun' : 'moon'} size={24} />
      </button>
      <button className={`menu-toggle${open ? ' open' : ''}`} type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu">
        <span /><span />
      </button>
      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobile-menu">
        {LINKS.map(([label, href], i) => <a key={href} href={href} style={{ '--i': i }} onClick={() => setOpen(false)}>{label}</a>)}
        <SocialLinks className="mobile-icons" />
      </div>
    </>
  )
}
