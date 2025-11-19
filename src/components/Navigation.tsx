import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../styles/Navigation.css";

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">Chandu Marru</span>
          <span className="logo-title">Full Stack Developer</span>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          <li className="nav-item">
            <button
              className="nav-links"
              onClick={() => scrollToSection("about")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              About
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-links"
              onClick={() => scrollToSection("skills")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Skills
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-links"
              onClick={() => scrollToSection("experience")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Experience
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-links"
              onClick={() => scrollToSection("projects")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Projects
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-links nav-links-mobile"
              onClick={() => scrollToSection("contact")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Contact
            </button>
          </li>
        </ul>

        <button
          className="nav-button"
          onClick={() => scrollToSection("contact")}
        >
          Let's Talk
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
