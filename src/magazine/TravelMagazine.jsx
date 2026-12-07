import { useState, useRef } from "react";
import "./TravelMagazine.css";
import PageSheet from "./PageSheet";
import MagazineCover from "./MagazineCover";
import MagazinePage from "./MagazinePage";
import newYork11 from "../assets/images/new-york/11.jpg";
import newYork9 from "../assets/images/new-york/9.jpg";
import newYork14 from "../assets/images/new-york/14.jpg";
import newYork7 from "../assets/images/new-york/7.jpg";
import newYork18 from "../assets/images/new-york/18.jpg";
import newYork10 from "../assets/images/new-york/10.jpg";
import newYork17 from "../assets/images/new-york/17.jpg";
function TravelMagazine({ language }) {
  const translations = {
    EN: {
      independentEdition: "INDEPENDENT TRAVEL EDITION",
      editorialTeam: "EDITORIAL TEAM",
      creativeDirection: "Creative Direction & Design",
      travelPhotography: "Travel Photography",
      storiesDiscoveries: "Stories & Discoveries",
      cityStories: "NEW YORK · CITY STORIES",
      cityOfContrasts: "A City of Contrasts",
      cityDescription:
        "Beyond the iconic skyline, there is another New York — vibrant, unexpected and full of stories. A city where every street has its own voice.",
      energyManhattan: "The Energy of Manhattan",
      manhattanDescription:
        "A city of contrasts, iconic architecture and endless discoveries.",
      newYork: "NEW YORK · USA",
      artOfCity: "The Art of the City",
      artDescription:
        "Discover the architecture, culture and creative energy of New York.",
      empireSubtitle: "NEW YORK · LANDMARKS",
      empireTitle: "Empire State Building",
      empireDescription:
        "Rising above Midtown Manhattan, the Empire State Building has become one of New York’s most enduring symbols. Its Art Deco silhouette captures the ambition, energy and timeless spirit of the city.",
      remembranceSubtitle: "NEW YORK · NEVER FORGOTTEN",
      remembranceTitle: "A Place of Remembrance",
      remembranceDescription:
        "A place of silence, reflection and remembrance. The 9/11 Memorial honors the lives lost and the courage of those who came together in the face of tragedy. Here, the city remembers.",
      manhattanSubtitle: "NEW YORK · THE CITY",
      manhattanTitle: "The Architecture of Manhattan",
      manhattanDescription:
        "A city shaped by ambition, where historic architecture meets the rhythm of modern life.",

      hotelSubtitle: "NEW YORK · ABOVE THE CITY",
      hotelTitle: "A View from Manhattan",
      hotelDescription:
        "From above, the city reveals another perspective — a breathtaking landscape of rooftops, streets and endless movement.",

      timesSquareSubtitle: "NEW YORK · CITY LIGHTS",
      timesSquareTitle: "The Heart of Times Square",
      timesSquareDescription:
        "Bright lights, giant screens and the energy of the crowds. Times Square captures the vibrant pulse of New York.",
    },

    UA: {
      independentEdition: "НЕЗАЛЕЖНЕ ТРЕВЕЛ-ВИДАННЯ",
      editorialTeam: "РЕДАКЦІЙНА КОМАНДА",
      creativeDirection: "Креативний напрямок та дизайн",
      travelPhotography: "Тревел-фотографія",
      storiesDiscoveries: "Історії та відкриття",
      cityStories: "НЬЮ-ЙОРК · ІСТОРІЇ МІСТА",
      cityOfContrasts: "Місто контрастів",
      cityDescription:
        "За межами культового хмарочосного силуету існує інший Нью-Йорк — яскравий, непередбачуваний і сповнений історій. Місто, де кожна вулиця має власний голос.",
      energyManhattan: "Енергія Мангеттена",
      manhattanDescription:
        "Місто контрастів, культової архітектури та нескінченних відкриттів.",
      newYork: "НЬЮ-ЙОРК · США",
      artOfCity: "Мистецтво міста",
      artDescription:
        "Відкрийте для себе архітектуру, культуру та творчу енергію Нью-Йорка.",
      empireSubtitle: "НЬЮ-ЙОРК · ВИЗНАЧНІ МІСЦЯ",
      empireTitle: "Емпайр-Стейт-Білдінг",
      empireDescription:
        "Підносячись над Мангеттеном, Емпайр-Стейт-Білдінг став одним із найвпізнаваніших символів Нью-Йорка. Його архітектура в стилі ар-деко втілює амбіції, енергію та неповторний дух міста.",
      remembranceSubtitle: "НЬЮ-ЙОРК · ПАМ'ЯТАЄМО",
      remembranceTitle: "Місце пам’яті",
      remembranceDescription:
        "Місце тиші, роздумів і пам’яті. Меморіал 11 вересня вшановує загиблих і мужність тих, хто об’єднався перед обличчям трагедії. Тут місто пам’ятає.",
      manhattanSubtitle: "НЬЮ-ЙОРК · МІСТО",
      manhattanTitle: "Архітектура Мангеттена",
      manhattanDescription:
        "Місто, сформоване амбіціями, де історична архітектура зустрічається з ритмом сучасного життя.",

      hotelSubtitle: "НЬЮ-ЙОРК · НАД МІСТОМ",
      hotelTitle: "Погляд на Мангеттен",
      hotelDescription:
        "З висоти місто відкривається по-іншому — захоплива панорама дахів, вулиць і нескінченного руху.",

      timesSquareSubtitle: "НЬЮ-ЙОРК · ВОГНІ МІСТА",
      timesSquareTitle: "Серце Таймс-сквер",
      timesSquareDescription:
        "Яскраві вогні, величезні екрани та енергія натовпу. Таймс-сквер передає пульс Нью-Йорка.",
    },
  };

  const t = translations[language];
  // const [currentPage, setCurrentPage] = useState(0);
  // const [innerOnTop, setInnerOnTop] = useState(false);
  const [desktopStep, setDesktopStep] = useState(0);
  const [desktopZStep, setDesktopZStep] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [mobileFlipped, setMobileFlipped] = useState(false);
  const [mobileDirection, setMobileDirection] = useState("forward");
  const touchStartX = useRef(0);

  // DESKTOP NAVIGATION

  // function handleInnerClick() {
  //   if (currentPage === 1) {
  //     setInnerOnTop(true);
  //     setCurrentPage(2);
  //   } else if (currentPage === 2) {
  //     setCurrentPage(1);
  //   }
  // }
  // function handleInnerTransitionEnd(event) {
  //   if (event.propertyName !== "transform") return;
  //   if (currentPage === 1) {
  //     setInnerOnTop(false);
  //   }
  // }
  function handleDesktopSheetClick(index) {
    if (index === desktopStep && desktopStep < desktopSheets.length) {
      setDesktopStep(index + 1);
    } else if (index === desktopStep - 1) {
      setDesktopZStep(index);
      setDesktopStep(index);
    }
  }
  function handleDesktopTransitionEnd(event) {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;

    setDesktopZStep(desktopStep);
  }
  // MOBILE PAGES
  const mobilePages = [
    <MagazineCover key="cover" />,
    <div className="inside-cover" key="inside-cover">
      <div className="editorial-overlay"></div>
      <div className="editorial-content">
        <span>{t.independentEdition}</span>
        <h2>TRAVEL JOURNAL</h2>
        <div className="editorial-details">
          <p>{t.editorialTeam}</p>
          <p>{t.creativeDirection}</p>
          <p>{t.travelPhotography}</p>
          <p>{t.storiesDiscoveries}</p>
          <small>NEW YORK · ISSUE 01 · 2026</small>
          <small>© TRAVEL JOURNAL</small>
        </div>
      </div>
    </div>,
    <MagazinePage
      key="page-03"
      topImage={newYork11}
      bottomImage={newYork9}
      subtitle={t.cityStories}
      title={t.cityOfContrasts}
      description={t.cityDescription}
      pageNumber="03"
    />,
    <MagazinePage
      key="page-04"
      leftImage={newYork14}
      rightImage={newYork7}
      bottomImage={newYork18}
      subtitle={t.empireSubtitle}
      title={t.empireTitle}
      description={t.empireDescription}
      pageNumber="04"
    />,
    <MagazinePage
      key="page-05"
      memorialTopImage={newYork10}
      bottomImage={newYork17}
      subtitle={t.remembranceSubtitle}
      title={t.remembranceTitle}
      description={t.remembranceDescription}
      pageNumber="05"
    />,
    <MagazinePage
      key="page-06"
      subtitle={t.manhattanSubtitle}
      title={t.manhattanTitle}
      description={t.manhattanDescription}
      pageNumber="06"
    />,
    <MagazinePage
      key="page-07"
      subtitle={t.hotelSubtitle}
      title={t.hotelTitle}
      description={t.hotelDescription}
      pageNumber="07"
    />,
    <MagazinePage
      key="page-08"
      subtitle={t.timesSquareSubtitle}
      title={t.timesSquareTitle}
      description={t.timesSquareDescription}
      pageNumber="08"
    />,
  ];
  // DESKTOP MAGAZINE SHEETS
  const desktopSheets = [
    {
      key: "cover",
      front: <MagazineCover />,
      back: (
        <div className="inside-cover">
          <div className="editorial-overlay"></div>

          <div className="editorial-top">
            <div className="editorial-left">
              <span>{t.independentEdition}</span>
              <h2>TRAVEL JOURNAL</h2>
            </div>

            <div className="editorial-right">
              <p>{t.editorialTeam}</p>
              <p>{t.creativeDirection}</p>
              <p>{t.travelPhotography}</p>
              <p>{t.storiesDiscoveries}</p>

              <small>
                NEW YORK · ISSUE 01 · 2026
                <br />© TRAVEL JOURNAL
              </small>
            </div>
          </div>
        </div>
      ),
    },

    {
      key: "pages-03-04",
      front: (
        <MagazinePage
          topImage={newYork11}
          bottomImage={newYork9}
          subtitle={t.cityStories}
          title={t.cityOfContrasts}
          description={t.cityDescription}
          pageNumber="03"
        />
      ),
      back: (
        <MagazinePage
          leftImage={newYork14}
          rightImage={newYork7}
          bottomImage={newYork18}
          subtitle={t.empireSubtitle}
          title={t.empireTitle}
          description={t.empireDescription}
          pageNumber="04"
        />
      ),
    },

    {
      key: "pages-05-06",
      front: (
        <MagazinePage
          memorialTopImage={newYork10}
          bottomImage={newYork17}
          subtitle={t.remembranceSubtitle}
          title={t.remembranceTitle}
          description={t.remembranceDescription}
          pageNumber="05"
        />
      ),
      back: (
        <MagazinePage
          subtitle={t.manhattanSubtitle}
          title={t.manhattanTitle}
          description={t.manhattanDescription}
          pageNumber="06"
        />
      ),
    },

    {
      key: "pages-07-08",
      front: (
        <MagazinePage
          subtitle={t.hotelSubtitle}
          title={t.hotelTitle}
          description={t.hotelDescription}
          pageNumber="07"
        />
      ),
      back: (
        <MagazinePage
          subtitle={t.timesSquareSubtitle}
          title={t.timesSquareTitle}
          description={t.timesSquareDescription}
          pageNumber="08"
        />
      ),
    },
  ];

  function handleTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event) {
    if (mobileFlipped) return;
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;
    if (Math.abs(difference) < 50) return;
    if (difference > 0 && mobilePage < mobilePages.length - 1) {
      setMobileDirection("forward");
      setMobileFlipped(true);
    } else if (difference < 0 && mobilePage > 0) {
      setMobileDirection("backward");
      setMobileFlipped(true);
    }
  }

  function handleMobileTransitionEnd(event) {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;
    if (!mobileFlipped) return;

    setMobilePage((page) =>
      mobileDirection === "forward" ? page + 1 : page - 1,
    );
    setMobileFlipped(false);
  }

  const targetMobilePage =
    mobileDirection === "forward" ? mobilePage + 1 : mobilePage - 1;
  const nextMobilePage = mobilePages[targetMobilePage];

  return (
    <div className="travel-magazine">
      <div className="magazine-book">
        {/* DESKTOP VERSION */}

        <div className="desktop-magazine">
          <div className="magazine-spread">
            <div className="magazine-right-page"></div>
          </div>

          {desktopSheets.map((sheet, index) => (
            <div
              className="desktop-sheet-wrapper"
              key={sheet.key}
              style={{
                zIndex:
                  index < desktopZStep
                    ? index + 1
                    : desktopSheets.length - index + 2,
              }}
            >
              <PageSheet
                className="desktop-sheet"
                front={sheet.front}
                back={sheet.back}
                flipped={desktopStep > index}
                onClick={() => handleDesktopSheetClick(index)}
                onTransitionEnd={handleDesktopTransitionEnd}
              />
            </div>
          ))}
        </div>
        {/* MOBILE VERSION */}
        <div
          className="mobile-magazine"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Сторінка під аркушем */}
          {mobileFlipped && (
            <div className="mobile-under-page">{nextMobilePage}</div>
          )}
          {/* Аркуш, який перегортаємо */}
          <PageSheet
            key={mobilePage}
            className={`mobile-sheet ${
              mobileDirection === "backward" ? "flip-backward" : ""
            }`}
            front={mobilePages[mobilePage]}
            back={nextMobilePage || mobilePages[mobilePage]}
            flipped={mobileFlipped}
            onTransitionEnd={handleMobileTransitionEnd}
          />

          <div className="mobile-page-indicator">
            {String(mobilePage + 1).padStart(2, "0")} /{" "}
            {String(mobilePages.length).padStart(2, "0")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TravelMagazine;
