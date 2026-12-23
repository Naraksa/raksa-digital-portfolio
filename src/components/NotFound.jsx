import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="container-narrow" aria-labelledby="not-found-heading">
      <div>
        <p className="eyebrow">404</p>
        <h1 id="not-found-heading" className="page-title">
          Page not found
        </h1>
        <p className="page-intro">
          This route does not exist. Return to the homepage or browse projects.
        </p>
        <div style={{ display: 'flex', gap: '18px', marginTop: '22px' }}>
          <Link to="/" className="inline-link">
            <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link to="/projects" className="inline-link">
            <span>Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
