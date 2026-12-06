import "./MagazinePage.css";

function MagazinePage({
  image,
  topImage,
  bottomImage,
  title,
  subtitle,
  description,
  pageNumber,
}) {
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
