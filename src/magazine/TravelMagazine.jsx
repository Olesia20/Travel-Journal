import { useState, useRef } from "react";
import "./TravelMagazine.css";

import PageSheet from "./PageSheet";
import MagazineCover from "./MagazineCover";
import MagazinePage from "./MagazinePage";

function TravelMagazine() {
  const [currentPage, setCurrentPage] = useState(0);
  const [innerOnTop, setInnerOnTop] = useState(false);
  const touchStartX = useRef(0);

  function handleNextPage() {
    if (currentPage === 0) {
      setCurrentPage(1);
    } else if (currentPage === 1) {
      setInnerOnTop(true);
      setCurrentPage(2);
    }
  }
  function handlePreviousPage() {
    if (currentPage === 2) {
      setCurrentPage(1);
    } else if (currentPage === 1) {
      setCurrentPage(0);
    }
  }
  function handleTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }
  function handleTouchEnd(event) {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (difference > 50) {
      handleNextPage();
    } else if (difference < -50) {
      handlePreviousPage();
    }
  }
  function handleInnerClick() {
    if (currentPage === 1) {
      setInnerOnTop(true);
      setCurrentPage(2);
    } else if (currentPage === 2) {
      setCurrentPage(1);
    }
  }
  function handleInnerTransitionEnd(event) {
    if (event.propertyName !== "transform") return;
    if (currentPage === 1) {
      setInnerOnTop(false);
    }
  }

  return (
    <div className="travel-magazine">
      <div
        className="magazine-book"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Наступна сторінка під аркушем — 05 */}
        <div className="magazine-spread">
          <div className="magazine-right-page">
            <MagazinePage
              subtitle="NEW YORK · USA"
              title="The Art of the City"
              description="Discover the architecture, culture and creative energy of New York."
              pageNumber="05"
            />
          </div>
        </div>

        {/* Обкладинка — 01 / 02 */}
        <PageSheet
          className="cover-sheet"
          front={<MagazineCover />}
          back={
            <div className="inside-cover">
              <span>INDEPENDENT TRAVEL EDITION</span>
              <h2>TRAVEL JOURNAL</h2>
              <p>Stories, places &amp; discoveries.</p>
              <small>02 · 2026 · ISSUE 01</small>
            </div>
          }
          flipped={currentPage > 0}
          onClick={() => setCurrentPage(currentPage === 0 ? 1 : 0)}
        />

        {/* Внутрішній аркуш — 03 / 04 */}

        <PageSheet
          className={`inner-sheet ${innerOnTop ? "inner-on-top" : ""}`}
          front={
            <MagazinePage
              subtitle="NEW YORK · USA"
              title="The City That Never Sleeps"
              description="A journey through the streets, architecture and atmosphere of New York."
              pageNumber="03"
            />
          }
          back={
            <MagazinePage
              subtitle="CITY STORIES"
              title="The Energy of Manhattan"
              description="A city of contrasts, iconic architecture and endless discoveries."
              pageNumber="04"
            />
          }
          flipped={currentPage === 2}
          onClick={handleInnerClick}
          onTransitionEnd={handleInnerTransitionEnd}
        />
      </div>
    </div>
  );
}

export default TravelMagazine;
