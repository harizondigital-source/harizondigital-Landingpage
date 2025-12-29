import { NavLink } from "react-router-dom";
import logo from "../assets/hdlogo.png";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Harizon Digital" />
        <span>Harizon Digital</span>
      </div>

      <nav className="menu">
        <NavLink to="/" end className="menu-link">
          Home
        </NavLink>
        <NavLink to="/about" className="menu-link">
          About
        </NavLink>
        <NavLink to="/contact" className="menu-link">
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
