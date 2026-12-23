import { profile } from '../data.js'
import { useInView } from '../hooks.js'
import Button from './Button.jsx'
import DecodeText from './DecodeText.jsx'

export default function Contact() {
  const [ref, visible] = useInView()
  return (
    <section id="contact" ref={ref} className={`contact${visible ? ' visible' : ''}`}>
      <DecodeText className="contact-title" text="Say hello" start={visible} />
      <span className="contact-divider" />
      <p className="contact-desc">{profile.contact}</p>
      <div className="contact-btn"><Button href={`mailto:${profile.email}`}>{profile.email}</Button></div>
    </section>
  )
}
