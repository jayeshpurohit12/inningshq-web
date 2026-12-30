import { Mail, MapPin, Phone, ShieldCheck, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS, DELETION_MAILTO, SUPPORT_MAILTO } from '../../data/business';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import './contact.css';

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact INNINGS HQ — Support, Business & Privacy Requests',
    description:
      'Contact INNINGS HQ (Ratlam, Madhya Pradesh, India) for app support, tournament inquiries, privacy requests, or account deletion.',
    canonicalPath: '/contact',
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero__kicker">{BUSINESS.legalName} · Support</p>
          <h1 className="page-hero__title">Contact us</h1>
          <p className="page-hero__lead">
            Reach out directly for support, tournament feedback, privacy inquiries, or
            account deletion requests. We typically respond within 1–2 business days.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-layout">
          <div className="contact-primary">
            <article className="contact-panel">
              <h2>Direct channels</h2>
              <p className="contact-panel__desc">
                For the fastest reply, email us with your registered mobile number (if
                applicable) and a brief description of your request.
              </p>

              <div className="contact-methods">
                <a className="contact-method" href={SUPPORT_MAILTO}>
                  <span className="contact-method__icon" aria-hidden="true">
                    <Mail size={18} strokeWidth={2.2} />
                  </span>
                  <span>
                    <small>Support &amp; Privacy Email</small>
                    <strong>{BUSINESS.email}</strong>
                  </span>
                </a>

                <a className="contact-method" href={BUSINESS.phoneHref}>
                  <span className="contact-method__icon" aria-hidden="true">
                    <Phone size={18} strokeWidth={2.2} />
                  </span>
                  <span>
                    <small>Business Phone (India)</small>
                    <strong className="tabular">{BUSINESS.phoneDisplay}</strong>
                  </span>
                </a>

                <div className="contact-method is-static">
                  <span className="contact-method__icon" aria-hidden="true">
                    <MapPin size={18} strokeWidth={2.2} />
                  </span>
                  <span>
                    <small>Registered Office</small>
                    <strong>{BUSINESS.fullAddress}</strong>
                  </span>
                </div>
              </div>
            </article>

            <article className="contact-panel contact-panel--deletion">
              <div className="contact-panel__title-row">
                <Trash2 size={18} strokeWidth={2.2} aria-hidden="true" />
                <h2>Account deletion requests</h2>
              </div>
              <p className="contact-panel__desc">
                You can delete your account instantly inside the app under{' '}
                <strong>Profile → Account → Delete Account</strong>. If you no longer have
                the app installed, send an email request with your registered mobile
                number.
              </p>
              <div className="contact-panel__actions">
                <a href={DELETION_MAILTO} className="btn btn-primary">
                  Email Deletion Request
                </a>
                <Link to="/privacy#account-deletion" className="btn btn-outline">
                  <ShieldCheck size={16} strokeWidth={2.2} />
                  View Deletion Policy
                </Link>
              </div>
            </article>
          </div>

          <aside className="contact-sidebar">
            <h2 className="contact-sidebar__heading">Business registration</h2>
            <dl className="biz-dl">
              <div>
                <dt>Legal Business Name</dt>
                <dd>{BUSINESS.legalName}</dd>
              </div>
              <div>
                <dt>Business Type</dt>
                <dd>{BUSINESS.entityType}</dd>
              </div>
              <div>
                <dt>Proprietor</dt>
                <dd>{BUSINESS.proprietor}</dd>
              </div>
              <div>
                <dt>Udyam Registration No.</dt>
                <dd className="tabular">{BUSINESS.udyamNumber}</dd>
              </div>
              <div>
                <dt>Primary Activity</dt>
                <dd>{BUSINESS.nicActivity}</dd>
              </div>
              <div>
                <dt>City &amp; State</dt>
                <dd>
                  {BUSINESS.city}, {BUSINESS.state} {BUSINESS.postalCode},{' '}
                  {BUSINESS.country}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
