import "./MagazinePage.css";

function MagazinePage({ image, title, subtitle, description, pageNumber }) {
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
