import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import "./Header.css";

function Header({ language, setLanguage, theme, toggleTheme, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavigation = (target) => {
    onNavigate(target);
    setMenuOpen(false);
  };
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
      <button
        className="header-logo"
        onClick={() => handleNavigation("home")}
        aria-label="Return to magazine cover"
      >
        TRAVEL JOURNAL
      </button>
      <nav className={`header-nav ${menuOpen ? "is-open" : ""}`}>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("about");
          }}
        >
          ABOUT
        </a>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("moma");
          }}
        >
          MoMA
        </a>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("guggenheim");
          }}
        >
          GUGGENHEIM
        </a>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("history");
          }}
        >
          NATURAL HISTORY
        </a>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("destinations");
          }}
        >
          DESTINATIONS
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
          title={theme === "light" ? "Dark theme" : "Light theme"}
        >
          {theme === "ligth" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
