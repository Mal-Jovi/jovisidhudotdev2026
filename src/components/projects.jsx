import "../css/projects.css";
import noryoAppScreenshot from "../assets/noryoAppScreenshot.png";

const projects = () => {
  return (
    <div className="projects-container">
      <header className="projects-heading">
        <h1 className="projects-title">Noryo</h1>
        <p className="caption-text">2026 – Present</p>
      </header>
      <section className="projects-section">
        <h2 className="projects-section-title">project overview</h2>
        <div className="projects-text">
          <p>
            Noryo is a cross-platform desktop app that uses Next.js for the
            interface and Tauri for the desktop shell. It provides day-to-day
            hospital clinic information all in one place and built for
          </p>
          <p>
            Noryo helps hospital clinics organize and access patient records,
            appointments, and medication information to support research and
            patient care.
          </p>

          <p>
            The backend uses an Apollo Server to expose a GraphQL API. Prisma
            handles queries and schema migrations for the MySQL database.
          </p>
        </div>
      </section>
      <section className="projects-section">
        <h2 className="projects-section-title projects-section-title-right">
          why i built it
        </h2>
        <div className="projects-text">
          <p>
            Associations between doctors, medical staff, patients, and
            medications are often tracked across multiple files and programs by
            clinic staff for day-to-day operations and can get lost in a sea of
            random notes, emails, spreadsheets, and deprecated programs.
          </p>
          <p>
            Noryo brings these records together in one application that syncs
            with a local hospital server. It keeps a version history and records
            who made each edit.
          </p>
          <p>
            These relationships matter for research and patient care
            assessments. Keeping a chronological history in one place and
            providing controls for data exports makes it easier to analyze the
            records and expose trends in data associations that were never
            tracked in one place before.
          </p>
        </div>
      </section>
      <div className="project-images">
        <img
          className="project-screenshot"
          src={noryoAppScreenshot}
          alt="Noryo Patients screen showing a searchable table of patient records, conditions, allergies, and medications"
        />
      </div>
    </div>
  );
};

export default projects;
