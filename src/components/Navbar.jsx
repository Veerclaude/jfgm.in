import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigationData';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

export default function Navbar({ onOpenSearch, onNavigateSection }) {
  const { pick, lang } = useLanguage();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setMobileExpanded(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isItemActive = (item) => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    if (location.pathname === item.path) return true;
    if (item.children) {
      return item.children.some(
        (child) =>
          location.pathname === child.path ||
          location.pathname.startsWith(`${child.path}/`)
      );
    }
    return false;
  };

  return (
    <nav className="main-navbar" aria-label="Main Navigation" ref={navRef}>
      <div className="container main-navbar__container">
        {/* Mobile Controls Bar */}
        <div className="mobile-nav-bar">
          <button
            type="button"
            className="mobile-nav-bar__toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>{lang === 'hi' ? 'मेनू' : 'MENU'}</span>
          </button>

          <button
            type="button"
            className="mobile-nav-bar__search"
            onClick={onOpenSearch}
            aria-label="Open site search"
          >
            <Search size={17} aria-hidden="true" />
            <span>{lang === 'hi' ? 'खोजें' : 'SEARCH'}</span>
          </button>
        </div>

        {/* Desktop Navigation Menu (Uppercase Clean Row Matched to Reference) */}
        <ul className="desktop-nav-list">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.id;

            return (
              <li
                key={item.id}
                className={`desktop-nav-item ${active ? 'is-active' : ''} ${isOpen ? 'is-open' : ''}`}
                onMouseEnter={() => hasChildren && setOpenDropdown(item.id)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <Link
                  to={item.path}
                  className="desktop-nav-link"
                  aria-current={active ? 'page' : undefined}
                  aria-haspopup={hasChildren ? 'true' : undefined}
                  aria-expanded={hasChildren ? isOpen : undefined}
                  onClick={(e) => {
                    if (hasChildren && openDropdown !== item.id) {
                      e.preventDefault();
                      setOpenDropdown(item.id);
                      return;
                    }
                    setOpenDropdown(null);
                    onNavigateSection?.();
                  }}
                >
                  <span>{pick(item.label)}</span>
                </Link>

                {hasChildren && (
                  <ul className="dropdown-menu" role="menu" aria-label={pick(item.label)}>
                    {item.children.map((child) => {
                      const childActive = location.pathname === child.path;
                      return (
                        <li key={child.path} role="none">
                          <Link
                            to={child.path}
                            role="menuitem"
                            className={`dropdown-menu__link ${childActive ? 'is-active' : ''}`}
                            onClick={() => {
                              setOpenDropdown(null);
                              onNavigateSection?.();
                            }}
                          >
                            {pick(child.label)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Navigation Accordion Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="mobile-nav-drawer">
          <div className="container">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.id;

                return (
                  <li key={item.id} className={`mobile-nav-item ${active ? 'is-active' : ''}`}>
                    {hasChildren ? (
                      <>
                        <div className="mobile-nav-row">
                          <Link
                            to={item.path}
                            className="mobile-nav-link"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              onNavigateSection?.();
                            }}
                          >
                            {pick(item.label)}
                          </Link>
                          <button
                            type="button"
                            className="mobile-nav-expand"
                            aria-expanded={expanded}
                            aria-label={`Expand ${pick(item.label)}`}
                            onClick={() =>
                              setMobileExpanded((prev) => (prev === item.id ? null : item.id))
                            }
                          >
                            <ChevronDown
                              size={16}
                              className={expanded ? 'rotated' : ''}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                        {expanded && (
                          <ul className="mobile-submenu">
                            {item.children.map((child) => (
                              <li key={child.path}>
                                <Link
                                  to={child.path}
                                  className={`mobile-submenu__link ${
                                    location.pathname === child.path ? 'is-active' : ''
                                  }`}
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    onNavigateSection?.();
                                  }}
                                >
                                  {pick(child.label)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className="mobile-nav-link"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onNavigateSection?.();
                        }}
                      >
                        {pick(item.label)}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
}
