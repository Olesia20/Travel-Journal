import { useState } from "react";
import "./Header.css";

function Header({ language, setLanguage, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        ☰
      </button>
      <div className="header-logo">TRAVEL JOURNAL</div>
      <nav className={`header-nav ${menuOpen ? "is-open" : ""}`}>
        <a href="#destination" onClick={() => setMenuOpen(false)}>
          DESTINATIO
        </a>
        <a href="#journal" onClick={() => setMenuOpen(false)}>
          JOURNAL
        </a>
        <a href="#about" onClick={() => setManuOpen(false)}>
          ABOUT
        </a>
      </nav>
      <div className="header-settings">
        <div className="language-switch">
          <button
            className={language === "EN" ? "active" : ""}
            onClick={() => setLanguage("EN")}
          >
            EN
          </button>
          <button
            className={language === "UA" ? "active" : ""}
            onClick={() => setLanguage("UA")}
          >
            UA
          </button>
        </div>
        <button
          className="theme-button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
        >
          {theme === "ligth" ? "☾" : "*"}
        </button>
      </div>
    </header>
  );
}

export default Header;
