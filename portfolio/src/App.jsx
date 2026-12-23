import Navbar from './components/Navbar.jsx'
import Intro from './components/Intro.jsx'
import Project from './components/Project.jsx'
import Profile from './components/Profile.jsx'
import Skills from './components/Skills.jsx'
import Details from './components/Details.jsx'
import Contact from './components/Contact.jsx'
import { profile, projects } from './data.js'
import { useTheme } from './hooks.js'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  return (
    <>
      <a className="skip" href="#project-1">Skip to main content</a>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Intro theme={theme} />
        {projects.map((project, i) => (
          <Project key={project.name} project={project} index={i} last={i === projects.length - 1} />
        ))}
        <Profile />
        <Skills />
        <Details />
        <Contact />
      </main>
      <footer className="footer">© 2026 {profile.name}</footer>
    </>
  )
}
