import Lottie from "lottie-react";
import heroAnimation from "../assets/Coding Develio.json";
import heroAnimationRight from "../assets/data analysis.json";
import "../styles/hero.css";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      {/* LEFT LOTTIE */}
      <div className="hero-lottie">
        <Lottie animationData={heroAnimationRight} loop autoplay />
      </div>

      {/* CENTER CONTENT */}
      <div className="hero-center">
        <h1>We Build Digital Solutions</h1>
        <p>
          Websites • Software • CRM • WordPress Plugins • UI/UX • Digital
          Marketing
        </p>
       <Link to="/contact">
  <button type="button">Get Started</button>
</Link>
      </div>

      {/* RIGHT LOTTIE */}
      <div className="hero-lottie">
        <Lottie animationData={heroAnimation} loop autoplay />
      </div>
    </section>
  );
};

export default Hero;
