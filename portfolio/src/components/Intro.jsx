import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import { reducedMotion } from '../hooks.js'
import DecodeText from './DecodeText.jsx'
import Orb from './Orb.jsx'

export default function Intro({ theme }) {
  const [ready, setReady] = useState(false)
  const [role, setRole] = useState(0)
  useEffect(() => {
    const start = setTimeout(() => setReady(true), 100)
    const cycle = reducedMotion() ? 0 : setInterval(() => setRole(r => (r + 1) % profile.roles.length), 3000)
    return () => { clearTimeout(start); clearInterval(cycle) }
  }, [])
  return (
    <section id="intro" className={`intro${ready ? ' ready' : ''}`}>
      <Orb light={theme === 'light'} />
      <div className="intro-text">
        <DecodeText as="h1" className="intro-name" text={profile.name} start={ready} />
        <p className="intro-title">
          <span className="row"><span className="word">{profile.title}</span></span>
          {/* the key restarts the wipe animation for each role */}
          <span className="row"><span className="plus">+</span><span className="word-cycle" key={role}>{profile.roles[role]}</span></span>
        </p>
      </div>
      <a href="#project-1" className="scroll-indicator" aria-label="Scroll to projects" />
    </section>
  )
}
