import "./MagazineCover.css";
import coverImage from "../assets/images/new-york/3.jpg";
function MagazineCover({ language }) {
  return (
    <div
      className="magazine-cover"
      style={{ backgroundImage: `url(${coverImage})` }}
    >
      <div className="cover-top">
        <span className="cover-logo">TRAVEL JOURNAL</span>
        <span className="cover-issue">ISSUE 01 / 2026</span>
      </div>
      <div className="cover-title">
        <h1>NEW YORK</h1>
        <p className="cover-bottom">
          {language === "UA"
            ? "МІСТО, ЩО НІКОЛИ НЕ СПИТЬ"
            : "THE CITY THAT NEVER SLEEPS"}
        </p>
      </div>
    </div>
  );
}
export default MagazineCover;
