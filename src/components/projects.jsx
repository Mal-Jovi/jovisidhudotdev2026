import "../css/projects.css";
import noryoAppScreenshot from "../assets/noryoAppScreenshot.png";

const projects = () => {
  return (
    <div className="projects-container">
      <header className="projects-heading">
        <h1 className="projects-title">Noryo</h1>
        <h4 className="caption-text">2026 – Present</h4>
      </header>
      <section className="projects-section">
        <h2 className="projects-section-title">project overview</h2>
        <div className="projects-text">
          <h3>
            Noryo helps hospital clinics organize and access patient records,
            appointments, and medication information to support research and
            patient care.
          </h3>
          <br />
          <h3>
            Noryo is a cross-platform desktop app that uses Next.js for the
            interface and Tauri for the desktop shell.
            <br />
            <br />
            The backend runs on Bun and uses Apollo Server to expose a GraphQL
            API. Prisma handles queries and schema migrations for the MySQL
            database.
          </h3>
        </div>
      </section>
      <section className="projects-section">
        <h2 className="projects-section-title projects-section-title-right">
          why i built it
        </h2>
        <div className="projects-text">
          <h3>
            Associations between doctors, medical staff, patients, and
            medications are often tracked across multiple files and programs by
            clinic staff for day-to-day operations and can get lost in a sea of
            random notes, emails, spreadsheets, and deprecated programs.
            <br />
            <br />
            Noryo brings these records together in one application that syncs
            with a local hospital server. It keeps a version history and records
            who made each edit.
            <br />
            <br />
            These relationships matter for research and patient care
            assessments. Keeping a chronological history in one place and
            providing controls for data exports makes it easier to analyze the
            records and expose trends in data associations that were never
            tracked in one place before.
          </h3>
        </div>
      </section>
      <div className="project-images">
        <img
          className="project-screenshot"
          src={noryoAppScreenshot}
          alt="Noryo application screenshot"
        />
      </div>
    </div>
  );
};

export default projects;
