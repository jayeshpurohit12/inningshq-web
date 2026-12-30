import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import { BrandMark } from '../brand-mark';
import './site-footer.css';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandMark tone="light" />
            <p className="site-footer__desc">
              Cricket tournament management, real-time ball-by-ball scoring, and
              YouTube Live broadcast overlays built for local clubs across India.
            </p>
            <p className="site-footer__udyam">
              MSME Udyam Reg.: <strong className="tabular">{BUSINESS.udyamNumber}</strong>
            </p>
          </div>

          <div>
            <h3 className="site-footer__heading">Pages</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/#features">Features</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/privacy#account-deletion">Account Deletion</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Registered Business</h3>
            <address className="site-footer__address">
              <p className="site-footer__legal">{BUSINESS.legalName}</p>
              <p>
                {BUSINESS.entityType} · Proprietor: {BUSINESS.proprietor}
              </p>
              <p>{BUSINESS.fullAddress}</p>
              <p>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            &copy; {BUSINESS.year} {BUSINESS.legalName} (Proprietor:{' '}
            {BUSINESS.proprietor}). All rights reserved.
          </span>
          <span>Made in Ratlam, Madhya Pradesh, India</span>
        </div>
      </div>
    </footer>
  );
}
