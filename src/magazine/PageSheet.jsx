import "./PageSheet.css";

function PageSheet({
  front,
  back,
  className = "",
  flipped = false,
  onClick,
  onTransitionEnd,
}) {
  return (
    <div
      className={`page-sheet ${className} ${flipped ? "is-flipped" : ""}`}
      onClick={onClick}
      onTransitionEnd={onTransitionEnd}
    >
      <div className="page-front">{front}</div>
      <div className="page-back">{back}</div>
    </div>
  );
}

export default PageSheet;
