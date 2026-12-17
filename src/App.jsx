import { useId } from "react";
import { Link, Routes, Route, useMatch } from "react-router-dom";
import "./css/base.css";
import "./css/navigation.css";
import AboutMe from "./components/aboutMe";
import Codex from "./components/projectPages/codex";
import Dashes from "./components/projectPages/dashes";
import ProjectsLayout from "./components/projectPages/projectsLayout";
import Noryo from "./components/projectPages/noryo";
import Tooltip from "./components/tooltip";
import Socials from "./components/socials";

const projectsPath = "/projects";
const aboutMePath = "/aboutMe";

function App() {
  const resumeDescriptionId = useId();
  const isProjects = useMatch(`${projectsPath}/*`) !== null;
  const isProjectsIndex = useMatch(projectsPath) !== null;
  const isAboutMe = useMatch(aboutMePath) !== null;
  const isHome = useMatch("/") !== null;
  const isAboutMeCurrent = isAboutMe || isHome;
  const aboutMainClass = isAboutMeCurrent ? "page-fade-in" : undefined;

  const resumeLink =
    "https://drive.google.com/file/d/1pAf5X_ptLDFz9aguG4zEytq653lMN5R6/view?usp=sharing";

  return (
    <div className={`pageContents${isProjectsIndex ? " projects-index" : ""}`}>
      <header className="header">
        <div className="title">
          <h1 className="name-text">Jovi Sidhu</h1>
          <p>Frontend Engineer</p>
        </div>
        <nav aria-label="Primary" className="navigation">
          <Link
            to={projectsPath}
            className={`button ${isProjects ? "active" : ""}`}
            aria-current={
              isProjectsIndex ? "page" : isProjects ? "location" : undefined
            }
          >
            projects
          </Link>
          <Tooltip
            id={resumeDescriptionId}
            text="PDF on Google Drive"
            showArrow
          >
            <a
              href={resumeLink}
              target="_blank"
              rel="noreferrer"
              className="button"
              aria-describedby={resumeDescriptionId}
            >
              resume
            </a>
          </Tooltip>
          <Link
            to={aboutMePath}
            className={`button ${isAboutMeCurrent ? "active" : ""}`}
            aria-current={isAboutMeCurrent ? "page" : undefined}
          >
            about me
          </Link>
        </nav>
      </header>
      <main className={isProjects ? "projects-main" : aboutMainClass}>
        <Routes>
          <Route path="/" element={<AboutMe />} />
          <Route path={projectsPath} element={<ProjectsLayout />}>
            <Route path="noryo" element={<Noryo />} />
            <Route path="dashes" element={<Dashes />} />
            <Route path="codex" element={<Codex />} />
          </Route>
          <Route path={aboutMePath} element={<AboutMe />} />
        </Routes>
        {!isProjects && <Socials />}
      </main>
    </div>
  );
}

export default App;
