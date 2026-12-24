import { screensNote } from "../data.js";
import { useInView } from "../hooks.js";
import Button from "./Button.jsx";
import { SCREENS } from "./Screens.jsx";

export default function Project({ project, index, last }) {
  const [ref, visible] = useInView();
  const { label, Screen } = SCREENS[project.screen];
  return (
    <section
      id={`project-${index + 1}`}
      ref={ref}
      className={`project${index % 2 ? " alt" : ""}${last ? " last" : ""}${visible ? " visible" : ""}`}
    >
      <div className="project-content">
        <div className="project-details">
          <div className="project-index">
            <span className="index-line" />
            <span className="index-num">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <p className="project-name">{project.name}</p>
          <h2 className="project-title">{project.title}</h2>
          <p className="project-desc">{project.description}</p>
          <ul className="project-stack">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div
            className="project-btn"
            style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}
          >
            {project.demo && <Button href={project.demo}>Live demo</Button>}
            <Button href={project.link.url}>{project.link.label}</Button>
          </div>
        </div>
        <div className="project-preview">
          <div className="laptop" role="img" aria-label={label}>
            <div className="laptop-lid">
              <div className="m-screen">
                <Screen />
              </div>
            </div>
            <div className="laptop-base" />
          </div>
        </div>
      </div>
      {last && <p className="note">{screensNote}</p>}
    </section>
  );
}
