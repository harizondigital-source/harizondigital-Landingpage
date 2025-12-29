import Hero from "../components/Hero";
import ServicesCard from "../components/ServicesCard";
import "../styles/home.css"
import {
  FaGlobe,
  FaUsersCog,
  FaWordpress,
  FaPalette,
  FaBullhorn
} from "react-icons/fa";

const Home = () => {
  return (
    <>
      <Hero />

      <section className="services-section">
        <div className="services-header">
          <h2>Our Services</h2>
          <p>
            Websites • Software • CRM • WordPress Plugins • UI/UX • Digital
            Marketing
          </p>
        </div>

        <div className="services-wrapper">
          <div className="services-scroll">
            <ServicesCard
              icon={<FaGlobe />}
              title="Website Development"
              description="Custom business websites using modern technologies."
            />
            <ServicesCard
              icon={<FaUsersCog />}
              title="CRM Software"
              description="Client-based CRM & billing software solutions."
            />
            <ServicesCard
              icon={<FaWordpress />}
              title="WordPress Plugins"
              description="Custom WordPress plugins based on client needs."
            />
            <ServicesCard
              icon={<FaPalette />}
              title="UI/UX Design"
              description="User-friendly and modern UI/UX designs."
            />
            <ServicesCard
              icon={<FaBullhorn />}
              title="Digital Marketing"
              description="SEO, Ads & online brand growth."
            />
            <ServicesCard
              icon={<FaGlobe />}
              title="Website Development"
              description="Custom business websites using modern technologies."
            />
            <ServicesCard
              icon={<FaUsersCog />}
              title="CRM Software"
              description="Client-based CRM & billing software solutions."
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
