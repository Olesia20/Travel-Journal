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
import newYork2 from "../assets/images/new-york/2.jpg";
import newYork5 from "../assets/images/new-york/5.jpg";
import newYork1 from "../assets/images/new-york/1.jpg";
import newYork8 from "../assets/images/new-york/8.jpg";
import newYork12 from "../assets/images/new-york/12.jpg";
import newYork15 from "../assets/images/new-york/15.jpg";
import newYork20 from "../assets/images/new-york/20.jpg";
import newYork4 from "../assets/images/new-york/4.jpg";
import moma4 from "../assets/images/MoMa/moma4.jpg";
import moma1 from "../assets/images/MoMa/moma1.jpg";
import moma2 from "../assets/images/MoMa/moma2.jpg";
import moma3 from "../assets/images/MoMa/moma3.jpg";
import moma5 from "../assets/images/MoMa/moma5.jpg";
import moma6 from "../assets/images/MoMa/moma6.jpg";
import moma7 from "../assets/images/MoMa/moma7.jpg";
import moma8 from "../assets/images/MoMa/moma8.jpg";
import moma9 from "../assets/images/MoMa/moma9.jpg";
import moma11 from "../assets/images/MoMa/moma11.jpg";
import moma12 from "../assets/images/MoMa/moma12.jpg";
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
      momaEyebrow: "THE MUSEUM OF MODERN ART",
      momaLogo: "MoMA",
      momaDescription:
        "Founded in 1929, MoMA brings together modern and contemporary art, design, architecture, photography and film.",
      momaTitleLabel: "A WORLD OF MODERN ART",

      batherLabel: "ARTWORK SPOTLIGHT",
      batherTitle: "Pablo Picasso — Bather",
      batherDetails: "1908–1909 · Oil on canvas · 129.8 × 96.8 cm",
      batherDescription:
        "Painted during the winter of 1908–1909, Bather reflects Picasso's movement towards early Cubism. The human figure is transformed into a composition of angular and curved forms, set against a simplified seaside landscape of sand, water and sky.",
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
      momaEyebrow: "THE MUSEUM OF MODERN ART",
      momaLogo: "MoMA",
      momaDescription:
        "Заснований у 1929 році, MoMA об'єднує колекції сучасного мистецтва, дизайну, архітектури, фотографії та кіно.",
      momaTitleLabel: "СВІТ СУЧАСНОГО МИСТЕЦТВА",

      batherLabel: "ІСТОРІЯ ОДНОГО ТВОРУ",
      batherTitle: "Пабло Пікассо — Bather",
      batherDetails: "1908–1909 · Полотно, олія · 129,8 × 96,8 см",
      batherDescription:
        "Створена взимку 1908–1909 років, картина «Купальниця» відображає рух Пікассо в напрямку раннього кубізму. Людська постать перетворюється на композицію з кутових і плавних форм на тлі спрощеного морського пейзажу — піску, води та неба.",
    },
  };

  const t = translations[language];
  const [desktopStep, setDesktopStep] = useState(0);
  const [desktopZStep, setDesktopZStep] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [mobileFlipped, setMobileFlipped] = useState(false);
  const [mobileDirection, setMobileDirection] = useState("forward");
  const touchStartX = useRef(0);

  // DESKTOP NAVIGATION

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
      photoTopImage={newYork2}
      photoBottomImage={newYork5}
      pageNumber="06"
    />,
    <MagazinePage
      key="page-07"
      topGalleryImages={[newYork8, newYork12]}
      bottomGalleryImages={[newYork15, newYork20]}
      pageNumber="07"
    />,

    <MagazinePage
      key="page-08"
      isMoMA
      image={moma4}
      subtitle={t.momaEyebrow}
      momaLogo={t.momaLogo}
      titleLabel={t.momaTitleLabel}
      description={t.momaDescription}
      artworkLabel={t.batherLabel}
      artworkTitle={t.batherTitle}
      artworkDetails={t.batherDetails}
      artworkDescription={t.batherDescription}
      pageNumber="08"
    />,
    <MagazinePage
      key="page-09"
      pageNumber="09"
      artworkGallery={[
        {
          image: moma3,
          title: "Mask of Fear",
          caption: "Paul Klee — Mask of Fear — 1932",
        },
        {
          image: moma11,
          title: "Bauhaus Stairway",
          caption: "Roy Lichtenstein — Bauhaus Stairway — 1988",
        },
        {
          image: moma5,
          title: "The Dream",
          caption: "Henri Rousseau — The Dream — 1910",
        },
      ]}
    />,
    <MagazinePage
      key="page-10"
      pageNumber="10"
      artworkGallery={[
        {
          image: moma6,
          title: "The Starry Night",
          caption: "Vincent van Gogh — The Starry Night — 1889",
        },
        {
          image: moma2,
          title: "Family Tree",
          caption: "Frida Kahlo — My Grandparents, My Parents and I — 1936",
        },
        {
          image: moma1,
          title: "The Lovers",
          caption: "René Magritte — The Lovers — 1928",
        },
      ]}
    />,
    <MagazinePage
      key="page-11"
      pageNumber="11"
      artworkGallery={[
        {
          image: moma8,
          title: "Portrait of Meijer de Haan",
          caption: "Paul Gauguin — Portrait of Meijer de Haan — 1889",
        },
        {
          image: moma12,
          title: "A Dedicated Follower of Fashion",
          caption: "Richard Hamilton — A Dedicated Follower of Fashion — 1980",
        },
        {
          image: moma7,
          title: "Emergency Room",
          caption: "Robert Colescott — Emergency Room — 1989",
        },
      ]}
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
          photoTopImage={newYork2}
          photoBottomImage={newYork5}
          pageNumber="06"
        />
      ),
    },

    {
      key: "pages-07-08",
      front: (
        <MagazinePage
          topGalleryImages={[newYork8, newYork12]}
          bottomGalleryImages={[newYork15, newYork20]}
          pageNumber="07"
        />
      ),

      back: (
        <MagazinePage
          isMoMA
          image={moma4}
          subtitle={t.momaEyebrow}
          momaLogo={t.momaLogo}
          titleLabel={t.momaTitleLabel}
          description={t.momaDescription}
          artworkLabel={t.batherLabel}
          artworkTitle={t.batherTitle}
          artworkDetails={t.batherDetails}
          artworkDescription={t.batherDescription}
          pageNumber="08"
        />
      ),
    },

    {
      key: "pages-09-10",
      front: (
        <MagazinePage
          artworkGallery={[
            {
              image: moma3,
              title: "Mask of Fear",
              caption: "Paul Klee — Mask of Fear — 1932",
            },
            {
              image: moma11,
              title: "Bauhaus Stairway",
              caption: "Roy Lichtenstein — Bauhaus Stairway — 1988",
            },
            {
              image: moma5,
              title: "The Dream",
              caption: "Henri Rousseau — The Dream — 1910",
            },
          ]}
          pageNumber="09"
        />
      ),
      back: (
        <MagazinePage
          artworkGallery={[
            {
              image: moma6,
              title: "The Starry Night",
              caption: "Vincent van Gogh — The Starry Night — 1889",
            },
            {
              image: moma2,
              title: "Family Tree",
              caption: "Frida Kahlo — My Grandparents, My Parents and I — 1936",
            },
            {
              image: moma1,
              title: "The Lovers",
              caption: "René Magritte — The Lovers — 1928",
            },
          ]}
          pageNumber="10"
        />
      ),
    },
    {
      key: "pages-11-12",
      front: (
        <MagazinePage
          artworkGallery={[
            {
              image: moma8,
              title: "Portrait of Meijer de Haan",
              caption: "Paul Gauguin — Portrait of Meijer de Haan — 1889",
            },
            {
              image: moma12,
              title: "A Dedicated Follower of Fashion",
              caption:
                "Richard Hamilton — A Dedicated Follower of Fashion — 1980",
            },
            {
              image: moma7,
              title: "Emergency Room",
              caption: "Robert Colescott — Emergency Room — 1989",
            },
          ]}
          pageNumber="11"
        />
      ),
      back: <MagazinePage pageNumber="12" />,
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
                    : desktopSheets.length - index + desktopZStep + 2,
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
