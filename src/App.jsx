import { useState } from "react";
import Header from "./components/Header";
import TravelMagazine from "./magazine/TravelMagazine";

function App() {
  const [language, setLanguage] = useState("EN")
  return (
    <div className="travel-journal">
      <Header language={ language} setLanguage={setLanguage} />
      <TravelMagazine language={language} />
    </div>
  );
}
export default App;
