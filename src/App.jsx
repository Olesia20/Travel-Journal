import { useState } from "react";
import Header from "./components/Header";
import TravelMagazine from "./magazine/TravelMagazine";

function App() {
  const [language, setLanguage] = useState("EN");
  const [theme, setTheme] = useState(
    localStorage.getItem("travel-theme") || "ligth",
  );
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
      />
      <TravelMagazine language={language} />
    </div>
  );
}
export default App;
