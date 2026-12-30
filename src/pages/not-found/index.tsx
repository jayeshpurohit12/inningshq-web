import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import './not-found.css';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found — INNINGS HQ',
    description: 'The page you requested could not be found on INNINGS HQ.',
    noindex: true,
  });

  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <p className="not-found__code tabular">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or may have moved.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/privacy" className="btn btn-outline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </section>
  );
}
