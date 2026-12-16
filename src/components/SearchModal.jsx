import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Search, X } from 'lucide-react';
import { SEARCHABLE_ROUTES } from '../data/navigationData';
import { NOTICES } from '../data/noticesData';
import './SearchModal.css';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedPages = q
    ? SEARCHABLE_ROUTES.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
    : SEARCHABLE_ROUTES.slice(0, 6);

  const matchedNotices = q
    ? NOTICES.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
      )
    : [];

  return (
    <div
      className="search-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search college website"
      onClick={onClose}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal__header">
          <h2>Search College Portal</h2>
          <button
            type="button"
            className="search-modal__close"
            onClick={onClose}
            aria-label="Close search dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="search-modal__input-wrap">
          <Search size={18} aria-hidden="true" />
          <label htmlFor="site-search-input" className="sr-only">
            Search pages, courses, notices, facilities
          </label>
          <input
            id="site-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, notices, courses, facilities..."
          />
        </div>

        <div className="search-modal__results">
          <p className="search-modal__group-title">
            {q ? `Matching Pages (${matchedPages.length})` : 'Popular Sections'}
          </p>

          {matchedPages.length === 0 && matchedNotices.length === 0 ? (
            <p className="search-modal__empty">
              No pages or circulars matched &ldquo;{query}&rdquo;. Try searching for Admission, B.Sc., Library, Examination, or Contact.
            </p>
          ) : (
            <>
              <ul className="search-results-list">
                {matchedPages.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="search-result-link"
                      onClick={onClose}
                    >
                      <span>{page.title}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              {matchedNotices.length > 0 && (
                <>
                  <p className="search-modal__group-title" style={{ marginTop: 16 }}>
                    Matching Notices ({matchedNotices.length})
                  </p>
                  <ul className="search-results-list">
                    {matchedNotices.map((notice) => (
                      <li key={notice.id}>
                        <a
                          href={notice.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="search-result-link"
                          onClick={onClose}
                        >
                          <span className="search-notice-title">
                            <FileText size={14} aria-hidden="true" />
                            <span>{notice.title}</span>
                          </span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
