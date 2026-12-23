import { useEffect, useState } from 'react'
import { reducedMotion } from '../hooks.js'

const GLYPHS = 's̵̙̫̰̯̉̈͑i̵̲̮̣̳͆v̶̦̆ä̷̪͙̭́́̕͘s̶̢͇͎̒́ä̷̠̉̾́n̸̡̬̥̓̆j̵̞̈́ă̸̠͚̬̼̕ŷ̶̰̰͝s̵̙̫̰̯̉̈͑i̵̲̮̣̳͆v̶̦̆ä̷̪͙̭́́̕͘s̶̢͇͎̒́ä̷̠̉̾́n̸̡̬̥̓̆j̵̞̈́ă̸̠͚̬̼̕ŷ̶̰̰͝s̵̙̫̰̯̉̈͑i̵̲̮̣̳͆v̶̦̆ä̷̪͙̭́́̕͘s̶̢͇͎̒́ä̷̠̉̾́n̸̡̬̥̓̆j̵̞̈́ă̸̠͚̬̼̕ŷ̶̰̰͝'

// Scrambled characters settle into the text once `start` is true
export default function DecodeText({ as: Tag = 'h2', text, start, ...props }) {
  const [shown, setShown] = useState(text)
  useEffect(() => {
    if (!start || reducedMotion()) return
    let settled = 0
    const id = setInterval(() => {
      settled += 0.4
      if (settled >= text.length) { setShown(text); clearInterval(id); return }
      setShown([...text].map((c, i) => (i < settled || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
    }, 40)
    return () => clearInterval(id)
  }, [start, text])
  return <Tag aria-label={text} {...props}>{shown}</Tag>
}
