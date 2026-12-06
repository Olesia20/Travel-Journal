import "./MagazinePage.css";

function MagazinePage({
  image,
  topImage,
  bottomImage,
  leftImage,
  rightImage,
  memorialTopImage,
  title,
  subtitle,
  description,
  pageNumber,
}) {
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
