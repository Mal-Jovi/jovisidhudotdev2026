import { useState, useEffect } from "react";
import { Routes, Route, useMatch, useNavigate } from "react-router-dom";
import "./css/base.css";
import "./css/navigation.css";
import joviLogo from "./assets/joviLogo3.png";
import AboutMe from "./components/aboutMe";
import Projects from "./components/projects";
import Wave from "./components/wave";
import Tooltip from "./components/tooltip";
import Socials from "./components/socials";

const projectsPath = "/projects";
const aboutMePath = "/aboutMe";

function App() {
  const navigate = useNavigate();
  const isProjects = useMatch(projectsPath) !== null;
  const isAboutMe = useMatch(aboutMePath) !== null;
  const isHome = useMatch("/") !== null;

  const [loadPage, setLoadPage] = useState(false);

  const resumeLink = "https://drive.google.com/file/d/1wEAFpRYKOIQR1C2oT6cB89DffxUgVSFs/view?usp=sharing"

  useEffect(() => {
    const pageLoadTimer = setTimeout(() => {
      setLoadPage(true);
    }, 800);

    return () => clearTimeout(pageLoadTimer);
  }, []);

  return (
    <>
      <div className="pageContents">
        <header className="side">
          <img src={joviLogo} className="logo" alt="" />
          {loadPage && (
            <nav aria-label="navigation" className="navigation">
              <button
                type="button"
                className={`button ${isProjects ? "active" : ""}`}
                onClick={() => navigate(projectsPath)}
              >
                projects
              </button>
              <Tooltip text="pdf on gdrive link" showArrow>
                <button
                  type="button"
                  className="button"
                  onClick={() =>
                    window.open(
                      resumeLink,
                      "_blank",
                      "noreferrer",
                    )
                  }
                >
                  resume
                </button>
              </Tooltip>
              <button
                type="button"
                className={`button ${isAboutMe || isHome ? "active" : ""}`}
                onClick={() => navigate(aboutMePath)}
              >
                about me
              </button>
            </nav>
          )}
        </header>
        {loadPage && (
          <main className={isProjects ? "projects-main" : undefined}>
            <Routes>
              <Route path="/" element={<AboutMe />} />
              <Route path={projectsPath} element={<Projects />} />
              <Route path={aboutMePath} element={<AboutMe />} />
            </Routes>
            {!isProjects && <Socials />}
          </main>
        )}
      </div>
      {loadPage && <Wave />}
    </>
  );
}

export default App;
