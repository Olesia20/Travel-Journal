import { useState, useRef, useEffect } from "react";
import "./TravelMagazine.css";
import PageSheet from "./PageSheet";
import MagazineCover from "./MagazineCover";
import TravelMap from "./TravelMap";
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
import gug1 from "../assets/images/solomon-moseum/gug1.jpg";
import gug2 from "../assets/images/solomon-moseum/gug2.jpg";
import gug5 from "../assets/images/solomon-moseum/gug5.jpg";
import gug9 from "../assets/images/solomon-moseum/gug9.jpg";
import gug11 from "../assets/images/solomon-moseum/gug11.jpg";
import gug4 from "../assets/images/solomon-moseum/gug4.jpg";
import gug6 from "../assets/images/solomon-moseum/gug6.jpg";
import gug8 from "../assets/images/solomon-moseum/gug8.jpg";
import gug10 from "../assets/images/solomon-moseum/gug10.jpg";
import history1 from "../assets/images/museum-history/history1.jpg";
import history2 from "../assets/images/museum-history/history2.jpg";
import history3 from "../assets/images/museum-history/history3.jpg";
import history4 from "../assets/images/museum-history/history4.jpg";
import history6 from "../assets/images/museum-history/history6.jpg";
import history7 from "../assets/images/museum-history/history7.jpg";
import history8 from "../assets/images/museum-history/history8.jpg";
import history9 from "../assets/images/museum-history/history9.jpg";
import history10 from "../assets/images/museum-history/history10.jpg";
function TravelMagazine({ language, navigationTarget }) {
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
      naturalHistoryEyebrow: "NEW YORK · MUSEUMS OF THE WORLD",
      naturalHistoryTitle: "AMERICAN MUSEUM OF NATURAL HISTORY",
      naturalHistoryDescription:
        "Discover the story of life on Earth — from prehistoric creatures to the wonders of the natural world.",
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
    naturalHistoryEyebrow: "НЬЮ-ЙОРК · МУЗЕЇ СВІТУ",
    naturalHistoryTitle: "АМЕРИКАНСЬКИЙ МУЗЕЙ ПРИРОДНИЧОЇ ІСТОРІЇ",
    naturalHistoryDescription:
      "Відкрийте історію життя на Землі — від доісторичних істот до дивовижного світу природи.",
  };

  const t = translations[language];
  const momaGallery09 = [
    {
      image: moma3,
      title: { EN: "Mask of Fear", UA: "Маска страху" },
      caption: {
        EN: "Paul Klee — Mask of Fear — 1932",
        UA: "Пауль Клее — Маска страху — 1932",
      },
    },
    {
      image: moma11,
      title: { EN: "Bauhaus Stairway", UA: "Сходи Баухаузу" },
      caption: {
        EN: "Roy Lichtenstein — Bauhaus Stairway — 1988",
        UA: "Рой Ліхтенштейн — Сходи Баухаузу — 1988",
      },
    },
    {
      image: moma5,
      title: { EN: "The Dream", UA: "Сон" },
      caption: {
        EN: "Henri Rousseau — The Dream — 1910",
        UA: "Анрі Руссо — Сон — 1910",
      },
    },
  ];

  const momaGallery10 = [
    {
      image: moma6,
      title: { EN: "The Starry Night", UA: "Зоряна ніч" },
      caption: {
        EN: "Vincent van Gogh — The Starry Night — 1889",
        UA: "Вінсент ван Гог — Зоряна ніч — 1889",
      },
    },
    {
      image: moma2,
      title: { EN: "Family Tree", UA: "Родинне дерево" },
      caption: {
        EN: "Frida Kahlo — My Grandparents, My Parents and I — 1936",
        UA: "Фріда Кало — Мої бабуся й дідусь, мої батьки та я — 1936",
      },
    },
    {
      image: moma1,
      title: { EN: "The Lovers", UA: "Закохані" },
      caption: {
        EN: "René Magritte — The Lovers — 1928",
        UA: "Рене Магрітт — Закохані — 1928",
      },
    },
  ];
  const momaGallery11 = [
    {
      image: moma8,
      title: {
        EN: "Portrait of Meijer de Haan",
        UA: "Портрет Меєра де Гаана",
      },
      caption: {
        EN: "Paul Gauguin — Portrait of Meijer de Haan — 1889",
        UA: "Поль Гоген — Портрет Меєра де Гаана — 1889",
      },
    },
    {
      image: moma12,
      title: {
        EN: "A Dedicated Follower of Fashion",
        UA: "Відданий послідовник моди",
      },
      caption: {
        EN: "Richard Hamilton — A Dedicated Follower of Fashion — 1980",
        UA: "Річард Гамільтон — Відданий послідовник моди — 1980",
      },
    },
    {
      image: moma7,
      title: { EN: "Emergency Room", UA: "Відділення невідкладної допомоги" },
      caption: {
        EN: "Robert Colescott — Emergency Room — 1989",
        UA: "Роберт Коулскотт — Відділення невідкладної допомоги — 1989",
      },
    },
  ];
  const guggenheimGallery13 = [
    {
      image: gug1,
      title: {
        EN: "Portrait of a Young Man",
        UA: "Портрет молодого чоловіка 1913-1914",
      },
      caption: {
        EN: "André Derain — Portrait of a Young Man",
        UA: "Андре Дерен — Портрет молодого чоловіка - c. 1913-1914",
      },
    },
    {
      image: gug5,
      title: {
        EN: "Soldier on a Folding Chair",
        UA: "Солдат на складному стільці",
      },
      caption: {
        EN: "Georges Seurat — Soldier on a Folding Chair — c. 1880–1881",
        UA: "Жорж Сера — Солдат на складному стільці — близько 1880–1881",
      },
    },
    {
      image: gug9,
      title: {
        EN: "White Wagtail",
        UA: "Біла плиска",
      },
      caption: {
        EN: "Hilma af Klint — Nature Studies — 1919–1920",
        UA: "Гільма аф Клінт — Етюди природи — 1919–1920",
      },
    },
    {
      image: gug11,
      title: {
        EN: "+ ×, Chapter 34",
        UA: "+ ×, Розділ 34",
      },
      caption: {
        EN: "R. H. Quaytman — + ×, Chapter 34 — 2018",
        UA: "Р. Г. Квейтман — + ×, Розділ 34 — 2018",
      },
    },
  ];
  const guggenheimGallery15 = [
    {
      image: gug10,
      title: {
        EN: "The Dove, No. 13",
        UA: "Голуб, № 13",
      },
      caption: {
        EN: "Hilma af Klint — The Dove, No. 13 — 1915",
        UA: "Гільма аф Клінт — Голуб, № 13 — 1915",
      },
    },
    {
      image: gug6,
      title: {
        EN: "The Seven-Pointed Star",
        UA: "Семикутна зірка",
      },
      caption: {
        EN: "Hilma af Klint — The Seven-Pointed Star — c. 1908",
        UA: "Гільма аф Клінт — Семикутна зірка — близько 1908",
      },
    },
    {
      image: gug4,
      title: {
        EN: "Woman Ironing",
        UA: "Жінка, що прасує",
      },
      caption: {
        EN: "Pablo Picasso — Woman Ironing — 1904",
        UA: "Пабло Пікассо — Жінка, що прасує — 1904",
      },
    },
    {
      image: gug8,
      title: {
        EN: "The Swan, No. 1",
        UA: "Лебідь, № 1",
      },
      caption: {
        EN: "Hilma af Klint — The Swan, No. 1 — 1915",
        UA: "Гільма аф Клінт — Лебідь, № 1 — 1915",
      },
    },
  ];
  const [desktopStep, setDesktopStep] = useState(0);
  const [desktopZStep, setDesktopZStep] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [mobileFlipped, setMobileFlipped] = useState(false);
  const [mobileDirection, setMobileDirection] = useState("forward");
  const [showSwipeHint, setShowSwipeHint] = useState(true);
  const touchStartX = useRef(0);
  // MENU NAVIGATION
  useEffect(() => {
    if (!navigationTarget) return;
    const navigation = {
      home: { desktop: 0, mobile: 0 },
      destinations: { desktop: 9, mobile: 18 },
      moma: { desktop: 4, mobile: 7 },
      guggenheim: { desktop: 6, mobile: 11 },
      history: { desktop: 7, mobile: 14 },
      about: { desktop: 9, mobile: 17 },
    };
    const target = navigation[navigationTarget];
    if (!target) return;
    setDesktopStep(target.desktop);
    setDesktopZStep(target.desktop);
    setMobilePage(target.mobile);
    setMobileFlipped(false);
    setMobileDirection("forward");
  }, [navigationTarget]);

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
    <div className="mobile-cover-wrapper" key="cover">
      <MagazineCover language={language} />

      {showSwipeHint && <div className="swipe-hint">SWIPE TO EXPLORE</div>}
    </div>,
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
      language={language}
      artworkGallery={momaGallery09}
    />,
    <MagazinePage
      key="page-10"
      pageNumber="10"
      language={language}
      artworkGallery={momaGallery10}
    />,
    <MagazinePage
      key="page-11"
      pageNumber="11"
      language={language}
      artworkGallery={momaGallery11}
    />,
    <MagazinePage
      key="page-12"
      image={gug2}
      isGuggenheim
      language={language}
      pageNumber="12"
    />,
    <MagazinePage
      key="page-13"
      guggenheimGallery={guggenheimGallery13}
      language={language}
      pageNumber="13"
    />,
    <MagazinePage
      key="page-14"
      guggenheimGallery={guggenheimGallery15}
      language={language}
      pageNumber="14"
    />,
    <MagazinePage
      key="page-15"
      image={history1}
      isNaturalHistory
      language={language}
      pageNumber="15"
    />,
    <MagazinePage
      key="page-16"
      topGalleryImages={[history8, history3]}
      bottomGalleryImages={[history2, history10]}
      naturalHistoryRightImage={history9}
      naturalHistoryLayout
      pageNumber="16"
    />,
    <MagazinePage
      key="page-17"
      topGalleryImages={[history6, history7]}
      bottomGalleryImages={[history4]}
      naturalHistoryPage17
      pageNumber="17"
    />,
    <MagazinePage
      key="page-18"
      isAbout
      aboutImage={newYork1}
      language={language}
      pageNumber="18"
    />,
    <div className="map-journal-page">
      <div className="map-journal-heading">
        <span>NEW YORK · USA</span>
        <h2>MANHATTAN</h2>
        <p>
          {language === "UA"
            ? "Місця, історії та спогади моєї подорожі."
            : "Places, stories and memories of my journey."}
        </p>
      </div>
      <div
        className="map-journal-container"
        onTouchStart={(event) => event.stopPropagation()}
        onTouchEnd={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        <TravelMap />
      </div>
      <span className="map-page-number">19</span>
    </div>,

    <div
      className="closing-journal-page"
      key="page-20"
      style={{ backgroundImage: `url(${newYork4})` }}
    >
      <div className="closing-journal-content">
        <span>TRAVEL JOURNAL · NEW YORK · ISSUE 01 / 2026</span>
        <h2>
          {language === "UA"
            ? "Дякую, що подорожували зі мною!"
            : "Thank you for travelling with me!"}
        </h2>
        <p>
          {language === "UA"
            ? "До нових історій, міст і відкриттів."
            : "Until the next stories, cities and discoveries."}
        </p>
        <small>© OLESIA KONONOVA · 2026</small>
      </div>
    </div>,
  ];
  // DESKTOP MAGAZINE SHEETS
  const desktopSheets = [
    {
      key: "cover",
      front: <MagazineCover language={language} />,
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
          language={language}
          artworkGallery={momaGallery09}
          pageNumber="9"
        />
      ),
      back: (
        <MagazinePage
          language={language}
          artworkGallery={momaGallery10}
          pageNumber="10"
        />
      ),
    },
    {
      key: "pages-11-12",
      front: (
        <MagazinePage
          language={language}
          artworkGallery={momaGallery11}
          pageNumber="11"
        />
      ),
      back: (
        <MagazinePage
          key="page-12"
          image={gug2}
          isGuggenheim
          language={language}
          pageNumber="12"
        />
      ),
    },
    {
      key: "pages-13-14",
      front: (
        <MagazinePage
          language={language}
          guggenheimGallery={guggenheimGallery13}
          pageNumber="13"
        />
      ),
      back: (
        <MagazinePage
          language={language}
          guggenheimGallery={guggenheimGallery15}
          pageNumber="14"
        />
      ),
    },
    {
      key: "pages-15-16",
      front: (
        <MagazinePage
          image={history1}
          isNaturalHistory
          language={language}
          pageNumber="15"
        />
      ),
      back: (
        <MagazinePage
          topGalleryImages={[history8, history3]}
          bottomGalleryImages={[history2, history10]}
          naturalHistoryRightImage={history9}
          naturalHistoryLayout
          pageNumber="16"
        />
      ),
    },

    {
      key: "pages-17-18",
      front: (
        <MagazinePage
          topGalleryImages={[history6, history7]}
          bottomGalleryImages={[history4]}
          naturalHistoryPage17
          pageNumber="17"
        />
      ),
      back: (
        <MagazinePage
          isAbout
          aboutImage={newYork1}
          language={language}
          pageNumber="18"
        />
      ),
    },
    {
      key: "pages-19-20",
      front: (
        <div className="map-journal-page">
          <div className="map-journal-heading">
            <span>NEW YORK · USA</span>
            <h2>MANHATTAN</h2>
            <p>
              {language === "UA"
                ? "Місця, історії та спогади моєї подорожі."
                : "Places, stories and memories of my journey."}
            </p>
          </div>

          <div
            className="map-journal-container"
            onTouchStart={(event) => event.stopPropagation()}
            onTouchEnd={(event) => event.stopPropagation()}
            onClick={(event) => event.stopPropagation()}
          >
            <TravelMap />
          </div>
          <span className="map-page-number">19</span>
        </div>
      ),
      back: (
        <div
          className="closing-journal-page"
          style={{ backgroundImage: `url(${newYork4})` }}
        >
          <div className="closing-journal-content">
            <span>TRAVEL JOURNAL · NEW YORK · ISSUE 01 / 2026 </span>
            <h2>
              {language === "UA"
                ? "Дякую, що подорожували зі мною!"
                : "Thank you for travelling with me!"}
            </h2>
            <p>
              {language === "UA"
                ? "До нових історій, міст і відкриттів."
                : "Until the next stories, cities and discoveries."}
            </p>
            <small>© OLESIA KONONOVA · 2026</small>
          </div>
        </div>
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
    if (mobilePage === 0 && mobileDirection === "forward") {
      setShowSwipeHint(false);
    }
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
          <div
            className={`magazine-spread ${
              desktopStep === desktopSheets.length ? "magazine-finished" : ""
            }`}
          >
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
