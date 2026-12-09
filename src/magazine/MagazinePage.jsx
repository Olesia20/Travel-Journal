import "./MagazinePage.css";

function MagazinePage({
  image,
  isMoMA,
  isGuggenheim,
  isNaturalHistory,
  isAbout,
  aboutImage,
  language,
  momaLogo,
  titleLabel,
  artworkLabel,
  artworkTitle,
  artworkDetails,
  artworkDescription,
  artworkGallery,
  guggenheimGallery,
  topImage,
  bottomImage,
  leftImage,
  rightImage,
  memorialTopImage,
  photoTopImage,
  photoBottomImage,
  topGalleryImages,
  bottomGalleryImages,
  naturalHistoryLayout,
  naturalHistoryRightImage,
  naturalHistoryPage17,
  title,
  subtitle,
  description,
  pageNumber,
}) {
  // PAGE 18 — ABOUT THE AUTHOR
  if (isAbout) {
    return (
      <div className="travel-page travel-page-about">
        <div className="about-layout">
          <div className="about-text">
            {/* <span>
              {language === "UA"
                ? "АВТОРСЬКИЙ TRAVEL JOURNAL"
                : "AN INDEPENDENT TRAVEL JOURNAL"}
            </span> */}
            <h2>{language === "UA" ? "Про журнал" : "About"}</h2>

            <p>
              {language === "UA"
                ? "Цей журнал — моя особиста історія подорожі до Нью-Йорка. Місце, де архітектура, мистецтво, історія та повсякденне життя міста переплітаються в незабутні враження.Створений із любов’ю до подорожей, фотографії та відкриттів"
                : "This journal is my personal story of a journey to New York. A place where architecture, art, history and everyday city life come together to create unforgettable memories.Created with a love for travel, photography and discovery."}
            </p>
            <p>{language === "UA" ? "" : ""}</p>
          </div>

          <div className="about-photo">
            <img src={aboutImage} alt="Travel journal author" />
          </div>
        </div>

        <div className="about-footer">All photographs by Olesia Kononova</div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // PAGE 08 — MoMA MUSEUM
  if (isMoMA) {
    return (
      <div className="travel-page travel-page-moma">
        <div className="moma-hero">
          <img src={image} alt="Museum of Modern Art, New York" />
          <div className="moma-heading">
            <span>{subtitle}</span>
            <h2>{momaLogo}</h2>
            <p>{description}</p>
          </div>
        </div>
        <div className="moma-content">
          <div className="moma-artwork">
            <p className="moma-title-label">{titleLabel}</p>

            <div className="moma-artwork-details">
              <span>{artworkLabel}</span>
              <h3>{artworkTitle}</h3>
              <small>{artworkDetails}</small>
              <p>{artworkDescription}</p>
            </div>
          </div>
        </div>
        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // PAGE 12 — GUGGENHEIM MUSEUM
  if (isGuggenheim) {
    return (
      <div className="travel-page travel-page-moma">
        <div className="moma-hero">
          <img src={image} alt="Solomon R. Guggenheim Museum, New York" />

          <div className="moma-heading guggenheim-heading">
            <span>
              {language === "UA"
                ? "НЬЮ-ЙОРК · МУЗЕЇ СВІТУ"
                : "NEW YORK · MUSEUMS OF THE WORLD"}
            </span>
            <p>
              {language === "UA"
                ? "Мистецтво модернізму та сучасності"
                : "Modern and contemporary art"}
            </p>
            <h2>
              {language === "UA"
                ? "МУЗЕЙ СОЛОМОНА Р. ГУГГЕНГАЙМА"
                : "THE SOLOMON R. GUGGENHEIM MUSEUM"}
            </h2>
          </div>
        </div>

        <div className="moma-content">
          <div className="moma-artwork">
            <p className="moma-title-label">
              {language === "UA" ? "НА ВИСТАВЦІ" : "ON VIEW"}
            </p>

            <div className="moma-artwork-details">
              <span>{language === "UA" ? "АНДРЕ ДЕРЕН" : "ANDRÉ DERAIN"}</span>

              <h3>
                {language === "UA"
                  ? "Портрет молодого чоловіка"
                  : "Portrait of a Young Man"}
              </h3>

              <small>c. 1913–1914</small>
            </div>
          </div>
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // Natural History MOSEUM
  if (isNaturalHistory) {
    return (
      <div className="travel-page travel-page-moma">
        <div className="moma-hero">
          <img src={image} alt="American Museum of Natural History, New York" />

          <div className="moma-heading natural-history-heading">
            <span>
              {language === "UA"
                ? "НЬЮ-ЙОРК · МУЗЕЇ СВІТУ"
                : "NEW YORK · MUSEUMS OF THE WORLD"}
            </span>

            <p>
              {language === "UA"
                ? "Історія життя на Землі"
                : "The story of life on Earth"}
            </p>

            <h2>
              {language === "UA"
                ? "АМЕРИКАНСЬКИЙ МУЗЕЙ ПРИРОДНИЧОЇ ІСТОРІЇ"
                : "AMERICAN MUSEUM OF NATURAL HISTORY"}
            </h2>
          </div>
        </div>

        <div className="moma-content">
          <div className="moma-artwork">
            <p className="moma-title-label">
              {language === "UA" ? "СВІТ ПРИРОДИ" : "THE NATURAL WORLD"}
            </p>

            <div className="moma-artwork-details">
              <span>
                {language === "UA"
                  ? "ВІД ДОІСТОРИЧНИХ ЧАСІВ ДО СЬОГОДЕННЯ"
                  : "FROM PREHISTORIC TIMES TO THE PRESENT"}
              </span>

              <h3>
                {language === "UA"
                  ? "Історія нашої планети"
                  : "The History of Our Planet"}
              </h3>

              <p>
                {language === "UA"
                  ? "Відкрийте історію життя на Землі — від доісторичних істот до дивовижного світу природи."
                  : "Discover the story of life on Earth — from prehistoric creatures to the wonders of the natural world."}
              </p>
            </div>
          </div>
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // GUGGENHEIM ARTWORK GALLERY
  if (guggenheimGallery) {
    return (
      <div className="travel-page travel-page-guggenheim-gallery">
        <div className="guggenheim-gallery-grid">
          {guggenheimGallery.map((artwork, index) => (
            <div className="guggenheim-gallery-item" key={index}>
              <img
                src={artwork.image}
                alt={
                  typeof artwork.title === "object"
                    ? artwork.title[language]
                    : artwork.title
                }
              />
              <p>
                {typeof artwork.caption === "object"
                  ? artwork.caption[language]
                  : artwork.caption}
              </p>
            </div>
          ))}
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // MoMA ARTWORK GALLERY
  if (artworkGallery) {
    return (
      <div className="travel-page travel-page-moma-gallery">
        <h2 className="moma-gallery-heading">
          {language === "UA"
            ? "ТРИ ПОГЛЯДИ НА СУЧАСНЕ МИСТЕЦТВО"
            : "THREE VISIONS OF MODERN ART"}
        </h2>

        <div className="moma-gallery-top">
          {artworkGallery.slice(0, 2).map((artwork, index) => (
            <div className="moma-gallery-item" key={index}>
              <img
                src={artwork.image}
                alt={
                  typeof artwork.title === "object"
                    ? artwork.title[language]
                    : artwork.title
                }
              />
              <p>
                {typeof artwork.caption === "object"
                  ? artwork.caption[language]
                  : artwork.caption}
              </p>
            </div>
          ))}
        </div>

        <div className="moma-gallery-bottom">
          <div className="moma-gallery-item">
            <img
              src={artworkGallery[2].image}
              alt={
                typeof artworkGallery[2].title === "object"
                  ? artworkGallery[2].title[language]
                  : artworkGallery[2].title
              }
            />
            <p>
              {typeof artworkGallery[2].caption === "object"
                ? artworkGallery[2].caption[language]
                : artworkGallery[2].caption}
            </p>
          </div>
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }

  // PAGE 06 — TWO PHOTOS
  if (photoTopImage && photoBottomImage) {
    return (
      <div className="travel-page travel-page-photo-pair">
        <img
          className="photo-pair-image photo-pair-top"
          src={photoTopImage}
          alt="New York city"
        />
        <img
          className="photo-pair-image photo-pair-bottom"
          src={photoBottomImage}
          alt="New York city"
        />
        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // NATURAL HISTORY — PAGE 16 SPECIAL LAYOUT
  if (naturalHistoryLayout) {
    return (
      <div className="travel-page travel-page-natural-history">
        <div className="natural-history-top">
          <div className="natural-history-left">
            <img src={topGalleryImages[0]} alt="Natural history exhibition" />
            <img src={topGalleryImages[1]} alt="Natural history exhibition" />
          </div>

          <div className="natural-history-right">
            <img
              src={naturalHistoryRightImage}
              alt="Natural history exhibition"
            />
          </div>
        </div>

        <div className="natural-history-bottom">
          <img src={bottomGalleryImages[0]} alt="Natural history exhibition" />
          <img src={bottomGalleryImages[1]} alt="Natural history exhibition" />
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // NATURAL HISTORY — PAGE 16 SPECIAL LAYOUT
  if (naturalHistoryLayout) {
    return (
      <div className="travel-page travel-page-natural-history">
        <div className="natural-history-top">
          <div className="natural-history-left">
            <img src={topGalleryImages[0]} alt="Natural history exhibition" />
            <img src={topGalleryImages[1]} alt="Natural history exhibition" />
          </div>

          <div className="natural-history-right">
            <img
              src={naturalHistoryRightImage}
              alt="Natural history exhibition"
            />
          </div>
        </div>

        <div className="natural-history-bottom">
          <img src={bottomGalleryImages[0]} alt="Natural history exhibition" />
          <img src={bottomGalleryImages[1]} alt="Natural history exhibition" />
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // NATURAL HISTORY — PAGE 17
  if (naturalHistoryPage17) {
    return (
      <div className="travel-page travel-page-photo-grid natural-history-page-17">
        <div className="photo-grid-row">
          {topGalleryImages.map((photo, index) => (
            <img
              key={`top-${index}`}
              src={photo}
              alt="Natural history exhibition"
            />
          ))}
        </div>

        <div className="photo-grid-row">
          <img src={bottomGalleryImages[0]} alt="Natural history exhibition" />
        </div>

        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }
  // PAGE 07 — TWO ROWS OF THREE PHOTOS
  if (topGalleryImages && bottomGalleryImages) {
    return (
      <div className="travel-page travel-page-photo-grid">
        <div className="photo-grid-row">
          {topGalleryImages.map((photo, index) => (
            <img
              key={`top-${index}`}
              src={photo}
              alt={`New York city ${index + 1}`}
            />
          ))}
        </div>

        <div className="photo-grid-row">
          {bottomGalleryImages.map((photo, index) => (
            <img
              key={`bottom-${index}`}
              src={photo}
              alt={`New York city ${index + 4}`}
            />
          ))}
        </div>
        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }

  if (memorialTopImage && bottomImage) {
    return (
      <div className="travel-page travel-page-memorial">
        <div className="memorial-top">
          <img src={memorialTopImage} alt="New York near the 9/11 Memorial" />
          <div className="memorial-text">
            {subtitle && <span>{subtitle}</span>}
            <h2>{title}</h2>
            {description && <p>{description}</p>}
          </div>
        </div>
        <div className="memorial-bottom-photo">
          <img
            className="memorial-bottom-image"
            src={bottomImage}
            alt="9/11 Memorial reflecting pool"
          />
          <span className="memorial-photo-caption">
            9/11 MEMORIAL · NEW YORK
          </span>
        </div>
        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }

  if (leftImage && rightImage && bottomImage) {
    return (
      <div className="travel-page travel-page-empire">
        <div className="empire-top-images">
          <img src={leftImage} alt="New York architecture" />
          <img src={rightImage} alt="Empire State Building" />
        </div>

        <div className="empire-text">
          {subtitle && <span>{subtitle}</span>}
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        <img
          className="empire-bottom-image"
          src={bottomImage}
          alt="New York city"
        />
        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }

  if (topImage && bottomImage) {
    return (
      <div className="travel-page travel-page-editorial">
        <img
          className="editorial-image editorial-image-top"
          src={topImage}
          alt="New York skyline"
        />
        <div className="editorial-text">
          {subtitle && <span>{subtitle}</span>}
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        <img
          className="editorial-image editorial-image-bottom"
          src={bottomImage}
          alt="New York street art"
        />
        <span className="travel-page-number">{pageNumber}</span>
      </div>
    );
  }

  return (
    <div className="travel-page">
      {image && <img className="travel-page-image" src={image} alt={title} />}
      <div className="travel-page-content">
        {subtitle && <span>{subtitle}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <span className="travel-page-number">{pageNumber}</span>
    </div>
  );
}

export default MagazinePage;
