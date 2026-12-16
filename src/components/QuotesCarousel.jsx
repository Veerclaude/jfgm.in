import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { FREEDOM_FIGHTER_QUOTES } from '../data/quotesData';
import './QuotesCarousel.css';

export default function QuotesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const total = FREEDOM_FIGHTER_QUOTES.length;

  useEffect(() => {
    if (isPaused || total <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeItem = FREEDOM_FIGHTER_QUOTES[activeIndex];

  return (
    <section
      className="quotes-carousel-section"
      aria-roledescription="carousel"
      aria-label="Freedom Fighters and Inspirational Quotes"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="quotes-carousel__decor" aria-hidden="true" />

      <div className="container quotes-carousel__container">
        <div className="quotes-carousel__top-label">
          <span>INSPIRING THOUGHTS &bull; राष्ट्रीय प्रेरणा स्रोत</span>
        </div>

        <div className="quotes-carousel__stage">
          <button
            type="button"
            className="quotes-arrow quotes-arrow--prev"
            onClick={goPrev}
            aria-label="Previous inspirational quote"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          {/* Animated Slide Content Keyed by activeIndex for Smooth Fade/Slide */}
          <div key={activeItem.id} className="quotes-slide">
            <div className="quotes-slide__portrait-col">
              <div className="quotes-portrait-frame">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="quotes-portrait-img"
                  width="180"
                  height="180"
                />
              </div>
            </div>

            <div className="quotes-slide__content-col">
              <blockquote className="quotes-hindi" lang="hi">
                <Quote size={18} className="quotes-quote-icon" aria-hidden="true" />
                &ldquo;{activeItem.hindiQuote}&rdquo;
              </blockquote>
              <p className="quotes-english">
                &ldquo;{activeItem.englishQuote}&rdquo;
              </p>
              <div className="quotes-attribution">
                <span className="quotes-name">
                  &mdash; {activeItem.name}{' '}
                  <span className="quotes-hindi-name" lang="hi">
                    ({activeItem.hindiName})
                  </span>
                </span>
                <span className="quotes-designation">{activeItem.designation}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="quotes-arrow quotes-arrow--next"
            onClick={goNext}
            aria-label="Next inspirational quote"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        {/* Indicators + Pause/Play Control */}
        <div className="quotes-carousel__controls">
          <div className="quotes-dots" role="tablist" aria-label="Select personality quote">
            {FREEDOM_FIGHTER_QUOTES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`${idx + 1}. ${item.name}`}
                className={`quotes-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="quotes-pause-btn"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume quotes slider' : 'Pause quotes slider'}
          >
            {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            <span>{isPaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
