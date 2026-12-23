import Icon from './Icon.jsx'

export default function Button({ href, children }) {
  const external = href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
  return <a className="btn" href={href} {...external}><span>{children}</span><Icon name="arrow" /></a>
}
