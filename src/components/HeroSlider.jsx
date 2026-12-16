import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/galleryData';
import { useLanguage } from '../context/LanguageContext';
import './HeroSlider.css';

export default function HeroSlider() {
  const { lang } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="Campus Highlights Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-slider__viewport">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentIndex ? 'is-active' : ''}`}
            aria-hidden={index !== currentIndex}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="hero-slide__img"
              style={slide.objectPosition ? { objectPosition: slide.objectPosition } : undefined}
            />
          </div>
        ))}

        {/* Representative Placeholder Tag (only shown when slide still uses an illustration placeholder) */}
        {activeSlide.badge && <span className="hero-placeholder-badge">{activeSlide.badge}</span>}

        {/* Navigation Arrows */}
        <button
          type="button"
          className="hero-arrow hero-arrow--prev"
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="hero-arrow hero-arrow--next"
          onClick={goNext}
          aria-label="Next slide"
        >
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </div>

      {/* Institutional Caption Band Below Photo (Keeps Campus Photograph Unobstructed) */}
      <div className="hero-caption-band">
        <div className="container hero-caption-band__inner">
          <div className="hero-caption-box">
            <span className="hero-caption-box__eyebrow">{activeSlide.eyebrow}</span>
            <h2 className="hero-caption-box__title">{activeSlide.title}</h2>
            <p className="hero-caption-box__subtitle">{activeSlide.subtitle}</p>
            <p className="hero-caption-box__desc">{activeSlide.caption}</p>
          </div>

          <div className="hero-caption-band__side">
            <div className="hero-caption-box__actions">
              <Link to="/about" className="btn btn--gold">
                <span>{lang === 'hi' ? 'महाविद्यालय देखें' : 'Explore College'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/admission/enquiry" className="btn btn--outline-white">
                <span>{lang === 'hi' ? 'प्रवेश पूछताछ' : 'Admission Enquiry'}</span>
              </Link>
            </div>

            {/* Slide Controls: Dots + Pause Toggle */}
            <div className="hero-controls">
              <div className="hero-dots" role="tablist" aria-label="Choose slide">
                {HERO_SLIDES.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={index === currentIndex}
                    aria-label={`Slide ${index + 1}: ${slide.title}`}
                    className={`hero-dot ${index === currentIndex ? 'is-active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="hero-pause-btn"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              >
                {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                <span>{isPaused ? 'Play' : 'Pause'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
