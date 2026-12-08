import "./MagazinePage.css";

function MagazinePage({
  image,
  isMoMA,
  momaLogo,
  titleLabel,
  artworkLabel,
  artworkTitle,
  artworkDetails,
  artworkDescription,
  artworkGallery,
  topImage,
  bottomImage,
  leftImage,
  rightImage,
  memorialTopImage,
  photoTopImage,
  photoBottomImage,
  topGalleryImages,
  bottomGalleryImages,
  title,
  subtitle,
  description,
  pageNumber,
}) {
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

  // MoMA ARTWORK GALLERY
  if (artworkGallery) {
    return (
      <div className="travel-page travel-page-moma-gallery">
        <h2 className="moma-gallery-heading">THREE VISIONS OF MODERN ART</h2>

        <div className="moma-gallery-top">
          {artworkGallery.slice(0, 2).map((artwork, index) => (
            <div className="moma-gallery-item" key={index}>
              <img src={artwork.image} alt={artwork.title} />
              <p>{artwork.caption}</p>
            </div>
          ))}
        </div>

        <div className="moma-gallery-bottom">
          <div className="moma-gallery-item">
            <img src={artworkGallery[2].image} alt={artworkGallery[2].title} />
            <p>{artworkGallery[2].caption}</p>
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
