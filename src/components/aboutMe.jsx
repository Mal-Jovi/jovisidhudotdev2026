import "../css/aboutMe.css";
import telusLogo from "../assets/telusLogo.svg";
import reactLogo from "../assets/reactLogo.svg";
import nextjsLogo from "../assets/nextjsLogo.svg";

const aboutMe = () => {
  return (
    <div className="about-me">
      <p>
        Hi, I'm Jovi, a Front-end developer based out of Vancouver that builds
        ui/ux with a variety of modern tools, and most commonly with
        {"\u00A0\u00A0"}
        <span className="logoWrapper">
          <img src={reactLogo} alt="Telus Logo" className="reactLogo" />
        </span>
        {"\u00A0"}and{"\u00A0"}
        <span className="logoWrapper">
          <img src={nextjsLogo} alt="Telus Logo" className="nextjsLogo" />
        </span>
        <br />
        <br />
        5+ years of experience at{"\u00A0\u00A0"}
        <span className="logoWrapper">
          <img src={telusLogo} alt="Telus Logo" className="telusLogo" />
        </span>
        {"\u00A0\u00A0"}
        crafting ui/ux from scratch, building out connect micro-front ends,
        maintaing common components, and more. I enjoy working with across the
        design and development process, making scalable, inuitive and beautiful
        user experiences.
        <br />
        <br />I am constantly building projects to explore my ideas and expand
        my experience with modern tools.
      </p>
    </div>
  );
};

export default aboutMe;
