import { useState, useRef } from "react";
import "./PageSheet.css";

function PageSheet({
  front,
  back,
  className = "",
  flipped = false,
  onClick,
  onTransitionEnd,
}) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const contentRef = useRef(null);
  const pinchRef = useRef(false);
  const startDistance = useRef(0);
  const startScale = useRef(1);
  const lastTouch = useRef(null);
  const startPosition = useRef({ x: 0, y: 0 });
  const isMobile = className.includes("mobile-sheet");
  function getDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }
  function limitPosition(x, y, currentScale) {
    const element = contentRef.current;
    if (!element) return { x, y };
    const maxX = (element.clientWidth * (currentScale - 1)) / 2;
    const maxY = (element.clientHeight * (currentScale - 1)) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }
  function handleZoomTouchStart(event) {
    if (!isMobile) return;
    if (event.touches.length === 2) {
      event.stopPropagation();
      event.preventDefault();
      pinchRef.current = true;
      startDistance.current = getDistance(event.touches);
      startScale.current = scale;
    } else if (scale > 1) {
      event.stopPropagation();
      event.preventDefault();
      lastTouch.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
      startPosition.current = position;
    }
  }
  function handleZoomTouchMove(event) {
    if (!isMobile) return;
    if (pinchRef.current && event.touches.length === 2) {
      event.stopPropagation();
      event.preventDefault();
      const distance = getDistance(event.touches);
      const nextScale = Math.max(
        1,
        Math.min(3, startScale.current * (distance / startDistance.current)),
      );
      setScale(nextScale);
      if (nextScale === 1) {
        setPosition({ x: 0, y: 0 });
      } else {
        setPosition((current) =>
          limitPosition(current.x, current.y, nextScale),
        );
      }
    } else if (scale > 1 && event.touches.length === 1 && lastTouch.current) {
      event.stopPropagation();
      event.preventDefault();
      const dx = event.touches[0].clientX - lastTouch.current.x;
      const dy = event.touches[0].clientY - lastTouch.current.y;
      setPosition(
        limitPosition(
          startPosition.current.x + dx,
          startPosition.current.y + dy,
          scale,
        ),
      );
    }
  }
  function handleZoomTouchEnd(event) {
    if (!isMobile) return;
    if (pinchRef.current) {
      event.stopPropagation();
      if (event.touches.length === 0) {
        pinchRef.current = false;
        lastTouch.current = null;
      }
    } else if (scale > 1) {
      event.stopPropagation();
      if (event.touches.length === 0) {
        lastTouch.current = null;
      }
    }
  }
  const zoomStyle = {
    transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
  };
  return (
    <div
      className={`page-sheet ${className} ${flipped ? "is-flipped" : ""}`}
      onClick={onClick}
      onTransitionEnd={onTransitionEnd}
      onTouchStart={handleZoomTouchStart}
      onTouchMove={handleZoomTouchMove}
      onTouchEnd={handleZoomTouchEnd}
      onTouchCancel={handleZoomTouchEnd}
    >
      <div className="page-front">
        {isMobile ? (
          <div className="page-zoom-content" ref={contentRef} style={zoomStyle}>
            {front}
          </div>
        ) : (
          front
        )}
      </div>

      <div className="page-back">
        {isMobile ? (
          <div className="page-zoom-content" style={zoomStyle}>
            {back}
          </div>
        ) : (
          back
        )}
      </div>
    </div>
  );
}

export default PageSheet;
