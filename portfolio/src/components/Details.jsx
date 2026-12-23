import { certifications, education, experience } from '../data.js'
import { useInView } from '../hooks.js'

const Entries = ({ title, items }) => (
  <>
    <h3 className="label">{title}</h3>
    {items.map(e => <div className="entry" key={e.title}><span className="entry-period">{e.period}</span><h4>{e.title}</h4><p>{e.detail}</p></div>)}
  </>
)

export default function Details() {
  const [ref, visible] = useInView()
  return (
    <section ref={ref} className={`details${visible ? ' visible' : ''}`}>
      <div className="details-grid">
        <div className="details-block"><Entries title="Experience" items={experience} /><Entries title="Education" items={education} /></div>
        <div className="details-block">
          <h3 className="label">Certifications</h3>
          <ul className="certs">
            {certifications.map(c => <li key={c.name}>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.name}</a> : c.name}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
