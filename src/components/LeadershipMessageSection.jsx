import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable Home Page Leadership Message section matching Principal's Message layout,
 * keeping Principal's Message untouched while avoiding duplicated markup across Director & Manager.
 */
export default function LeadershipMessageSection({
  id,
  eyebrow,
  title,
  tinted = false,
  photoSrc,
  photoAlt,
  person,
  readMorePath,
}) {
  return (
    <section
      className={`page-section ${tinted ? 'page-section--tinted' : ''}`}
      aria-labelledby={id}
    >
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__eyebrow">{eyebrow}</span>
          <h2 id={id} className="section-heading__title">
            {title}
          </h2>
        </div>

        <div className="principal-card leadership-card-hover academic-box academic-box--gold-top">
          <div className="principal-card__photo">
            <img
              src={photoSrc}
              alt={photoAlt}
              width="260"
              height="303"
            />
            <div className="principal-card__identity">
              <p className="principal-name">{person.name}</p>
              <p className="principal-desig">{person.designation}</p>
            </div>
          </div>

          <div className="principal-card__body">
            <blockquote className="principal-quote">
              &ldquo;{person.quote}&rdquo;
            </blockquote>
            {person.messageParagraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
            <div className="principal-card__footer">
              <Link to={readMorePath} className="btn btn--outline-maroon btn--sm">
                <span>Read Full Message</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
