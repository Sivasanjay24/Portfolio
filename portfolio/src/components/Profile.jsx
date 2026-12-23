import { profile } from '../data.js'
import { useInView } from '../hooks.js'
import Button from './Button.jsx'
import DecodeText from './DecodeText.jsx'

export default function Profile() {
  const [ref, visible] = useInView()
  return (
    <section id="details" ref={ref} className={`profile${visible ? ' visible' : ''}`}>
      <div className="profile-content">
        <div>
          <DecodeText className="profile-title" text="Hi there" start={visible} />
          {profile.about.map(p => <p className="profile-desc" key={p}>{p}</p>)}
          <div className="profile-btn"><Button href="#contact">Send me a message</Button></div>
        </div>
        <div>
          <p className="profile-tag"><span className="index-line" />About me</p>
          <div className="profile-image">
            {profile.photo
              ? <img src={profile.photo} alt={profile.name} />
              : <div className="profile-placeholder"><span>{profile.initials}</span><small>{profile.location}</small></div>}
          </div>
        </div>
      </div>
    </section>
  )
}
