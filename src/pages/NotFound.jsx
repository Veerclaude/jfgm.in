import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta('Page Not Found (404)');

  return (
    <section className="page-section" aria-labelledby="not-found-heading">
      <div className="container">
        <div
          className="academic-box"
          style={{
            maxWidth: 640,
            margin: '24px auto',
            textAlign: 'center',
            padding: '38px 24px',
          }}
        >
          <p
            style={{
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#78001d',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            Error 404
          </p>
          <h1 id="not-found-heading" style={{ color: '#78001d', marginBottom: 12 }}>
            Page Not Found
          </h1>
          <p style={{ color: '#555555', marginBottom: 24 }}>
            The requested college webpage could not be found or may have been moved. Please return
            to the Home page or use the navigation menu above.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--primary">
              <Home size={16} aria-hidden="true" />
              <span>Return to Home</span>
            </Link>
            <Link to="/contact" className="btn btn--outline-maroon">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Contact College Office</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
