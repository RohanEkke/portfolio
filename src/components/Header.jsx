
import { useState } from "react";
import "./header.css";
import logo from "../assets/img/re-logo.png";
import { MoveUpRight } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">

        <a href="#home" className="logo">
          <img src={logo} alt="RE Logo" />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>

          <a
            href="#contact"
            className="contact-btn"
            onClick={closeMenu}
          >
            Contact Me <MoveUpRight size={15} strokeWidth={3} />
          </a>
        </nav>

      </div>
    </header>
  );
};

export default Header;
