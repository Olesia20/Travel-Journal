import { useState } from "react";
import Header from "./components/Header";
import TravelMagazine from "./magazine/TravelMagazine";

function App() {
  const [language, setLanguage] = useState("EN");
  const [theme, setTheme] = useState(
    localStorage.getItem("travel-theme") || "ligth",
  );
  const [navigationTarget, setNavigationTarget] = useState(null);

  const toggleTheme = () => {
    const newTheme = theme === "ligth" ? "dark" : "ligth";
    setTheme(newTheme);
    localStorage.setItem("travel-theme", newTheme);
  };

  return (
    <div className="travel-journal" data-theme={theme}>
      <Header
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
        onNavigate={setNavigationTarget}
      />
      <TravelMagazine language={language} navigationTarget={navigationTarget} />
      <footer className="site-footer">
        <div className="footer-main">
          <span className="footer-title">TRAVEL JOURNAL · 2026</span>

          <a
            href="https://github.com/Olesia20/Travel-Journal"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB
          </a>
          <a
            href="https://travel-journal-challenge.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            NETLIFY
          </a>
        </div>
        <span className="footer-credit">Photography by Olesia Kononova</span>
      </footer>
    </div>
  );
}

export default App;
