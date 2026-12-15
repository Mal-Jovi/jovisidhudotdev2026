import "../css/aboutMe.css";
import telusLogo from "../assets/telusLogo.svg";
import reactLogo from "../assets/reactLogo.svg";
import nextjsLogo from "../assets/nextjsLogo.svg";

const aboutMe = () => {
  return (
    <div className="about-me">
      <p>
        Hi, I'm Jovi, a Front-end developer based out of Vancouver who builds
        ui/ux with a variety of modern tools, and most commonly with
        {"\u00A0\u00A0"}
        <span className="logoWrapper">
          <img src={reactLogo} alt="React" className="reactLogo" />
        </span>
        {"\u00A0"}and{"\u00A0"}
        <span className="logoWrapper">
          <img src={nextjsLogo} alt="Next.js" className="nextjsLogo" />
        </span>
        <br />
        <br />
        5+ years of experience at{"\u00A0\u00A0"}
        <span className="logoWrapper">
          <img src={telusLogo} alt="TELUS" className="telusLogo" />
        </span>
        {"\u00A0\u00A0"}
        crafting ui/ux from scratch, building out connect micro-front ends,
        maintaining common components, and more. I enjoy working across the
        design and development process, making scalable, intuitive and beautiful
        UX.
        <br />
        <br />I am constantly building projects to explore my ideas and expand
        my experience with modern tools.
      </p>
    </div>
  );
};

export default aboutMe;
