import {
  SiReact,
  SiAngular,
  SiVuedotjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiFigma,
} from "react-icons/si";
import "../styles/about.css";
import expertEdgeLogo from "../assets/Expertedge.png";

const About = () => {
  
  return (
    <section className="about">
      {/* HEADER */}
      <div className="about-header">
        <h1>About Harizon Digital</h1>
        <p>
          We build scalable, high-quality digital solutions for growing
          businesses.
        </p>
      </div>

      {/* ABOUT CONTENT */}
      <div className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            Harizon Digital is a software development and digital solutions
            company delivering CRM software, web applications, WordPress
            plugins, UI/UX design, and digital marketing services.
          </p>

          <p>
            I’m <strong>Hari Prakash</strong>, the founder of Harizon Digital.
            I’ve worked with more than three companies and successfully
            delivered <strong>13+ projects</strong> across multiple domains.
          </p>

          <p>
            We have a strong team of senior developers, UI/UX designers, and a
            dedicated digital marketing team. Our goal is to deliver
            high-quality projects efficiently and at a budget-friendly cost.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Team Work"
          />
        </div>
      </div>

      {/* TECHNOLOGIES */}
      <div className="tech-section">
        <h2>Technologies We Use</h2>

        <div className="tech-scroll">
          <div className="tech-track">
            <span><SiReact /> React.js</span>
            <span><SiAngular /> Angular</span>
            <span><SiVuedotjs /> Vue.js</span>
            <span><SiNextdotjs /> Next.js</span>
            <span><SiNodedotjs /> Node.js</span>
            <span><SiPhp /> PHP</span>
            <span><SiPython /> Python</span>
            <span><SiFigma /> Figma</span>

            {/* duplicate for smooth scroll */}
            <span><SiReact /> React.js</span>
            <span><SiAngular /> Angular</span>
            <span><SiVuedotjs /> Vue.js</span>
            <span><SiNextdotjs /> Next.js</span>
            <span><SiNodedotjs /> Node.js</span>
            <span><SiPhp /> PHP</span>
            <span><SiPython /> Python</span>
            <span><SiFigma /> Figma</span>
          </div>
        </div>
      </div>

      {/* CLIENT */}
      <div className="client-section">
        <h2>Trusted Client</h2>

        <div className="client-card">
           <img
      src={expertEdgeLogo}
      alt="Expert Edge Medical Innovations"
    />
          <p>Expert Edge Medical Solutions</p>
        </div>
      </div>
    </section>
  );
};

export default About;
