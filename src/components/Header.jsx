import { useState } from "react";
import "./Header.css";

function Header() {
  const [language, setLanguage] = useState("EN");
  console.log("Current language:", language);

  return (
    <header className="header">
      <div className="header-logo">TRAVEL JOURNAL</div>

      <nav className="header-nav">
        <a href="#destinations">DESTINATIONS</a>
        <a href="#journal">JOURNAL</a>
        <a href="#about">ABOUT</a>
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
            onClick={() => {
              alert("UA Clicked!");
              setLanguage("UA");
            }}
          >
            UA
          </button>
        </div>
        <button className="theme-button">*</button>
      </div>
    </header>
  );
}

export default Header;
