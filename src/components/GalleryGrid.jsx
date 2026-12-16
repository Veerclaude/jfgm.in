import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/galleryData';
import './GalleryGrid.css';

const GALLERY_CATEGORIES = ['All', 'Campus', 'Academic', 'Events', 'Cultural'];

export default function GalleryGrid({ limit = null }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="gallery-module">
      <div className="gallery-filters" role="tablist" aria-label="Filter gallery images">
        {GALLERY_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`gallery-filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
            onClick={() => {
              setSelectedCategory(category);
              setLightboxIndex(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visibleItems.map((item, idx) => (
          <figure key={item.id} className="gallery-card">
            <button
              type="button"
              className="gallery-card__trigger"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="gallery-card__img"
                style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
              />
              <span className="gallery-card__zoom">
                <ZoomIn size={16} aria-hidden="true" />
              </span>
              <span className="gallery-card__cat">{item.category}</span>
            </button>
            <figcaption className="gallery-card__caption">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="gallery-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox__close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="gallery-lightbox__media">
              <img src={activeItem.image} alt={activeItem.title} />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-lightbox__nav gallery-lightbox__nav--prev"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="gallery-lightbox__nav gallery-lightbox__nav--next"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % visibleItems.length)}
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="gallery-lightbox__details">
              <span className="gallery-lightbox__badge">{activeItem.category}</span>
              <h3>{activeItem.title}</h3>
              <p>{activeItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
