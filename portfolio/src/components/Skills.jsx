import { skillGroups } from '../data.js'
import { useInView } from '../hooks.js'
import DecodeText from './DecodeText.jsx'
import Icon from './Icon.jsx'

const all = skillGroups.flatMap(g => g.items)
const half = Math.ceil(all.length / 2)

// The row is repeated so that the loop has no visible seam
const Track = ({ items, reverse }) => (
  <div className={`marquee-track${reverse ? ' reverse' : ''}`}>
    {[0, 1, 2, 3].flatMap(copy => items.map(s => (
      <span className="marquee-item" key={copy + s.name} style={{ '--c': s.color }}><Icon name={s.icon} />{s.name}</span>
    )))}
  </div>
)

export default function Skills() {
  const [ref, visible] = useInView()
  return (
    <section id="skills" ref={ref} className={`skills${visible ? ' visible' : ''}`}>
      <div className="skills-head">
        <div className="project-index"><span className="index-line" /><span className="index-num">Skills</span></div>
        <DecodeText className="skills-title" text="My toolkit" start={visible} />
        <p className="skills-sub">The technologies I use to design, build and ship, from React interfaces to APIs and databases.</p>
      </div>
      <div className="marquee" aria-hidden="true"><Track items={all.slice(0, half)} /><Track items={all.slice(half)} reverse /></div>
      <div className="skill-groups">
        {skillGroups.map((group, i) => (
          <div className="skill-group" key={group.name} style={{ '--d': `${i * 80}ms` }}>
            <h3 className="skill-group-name"><span>{String(i + 1).padStart(2, '0')}</span>{group.name}</h3>
            <ul className="skill-tiles">
              {group.items.map(s => (
                <li className="skill-tile" key={s.name} style={{ '--c': s.color }}>
                  <span className="skill-icon"><Icon name={s.icon} size={28} /></span><span className="skill-name">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
