import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Sidebar.css';

export default function Sidebar({ sectionTitle, links }) {
  const location = useLocation();
  const { pick } = useLanguage();

  return (
    <aside className="inner-sidebar" aria-label={`${sectionTitle} navigation`}>
      <div className="sidebar-menu-box">
        <div className="sidebar-menu-box__header">
          <h2>{sectionTitle}</h2>
        </div>

        <ul className="sidebar-menu-list">
          {links.map((item) => {
            const isNestedPath = item.path.split('/').filter(Boolean).length > 1;
            const isActive =
              location.pathname === item.path ||
              (isNestedPath && location.pathname.startsWith(`${item.path}/`));
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`sidebar-menu-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <ChevronRight size={14} className="sidebar-menu-chevron" aria-hidden="true" />
                  <span>{pick(item.label)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
