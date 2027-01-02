import { BUSINESS, DELETION_MAILTO } from '../../data/business';
import {
  COLLECTED_DATA_ROWS,
  DELETION_TABLE_ROWS,
  PRIVACY_TOC,
} from '../../data/privacy';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import './privacy.css';

export default function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Policy & Account Deletion — INNINGS HQ',
    description:
      'How INNINGS HQ collects, protects, uses, and deletes your personal data, including step-by-step account deletion instructions.',
    canonicalPath: '/privacy',
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="page-hero__kicker">Official Policy · {BUSINESS.legalName}</p>
          <h1 className="page-hero__title">Privacy Policy</h1>
          <p className="page-hero__lead">
            How <strong>{BUSINESS.legalName}</strong> collects, uses, protects, and deletes
            your personal data when you create tournaments, manage teams, score cricket
            matches live, and broadcast via YouTube Live.
          </p>
          <div className="privacy-meta">
            <span>
              <strong>Legal Business:</strong> {BUSINESS.legalName}
            </span>
            <span>
              <strong>Proprietor:</strong> {BUSINESS.proprietor}
            </span>
            <span>
              <strong>Udyam Reg.:</strong> {BUSINESS.udyamNumber}
            </span>
            <span>
              <strong>Last Updated:</strong> {BUSINESS.lastUpdated}
            </span>
          </div>
          <div className="privacy-hero-actions">
            <a className="btn btn-lime" href="#account-deletion">
              Delete Your Account
            </a>
            <a className="btn btn-outline-light" href="#contact">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <div className="container privacy-layout">
        <nav className="privacy-toc" aria-label="Privacy policy sections">
          <p className="privacy-toc__title">On this page</p>
          <ol>
            {PRIVACY_TOC.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={'danger' in item && item.danger ? 'is-danger' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="privacy-content">
          <div className="highlights" aria-label="Privacy summary">
            <div className="highlight">
              <small>No ads / No tracking</small>
              <strong>Zero ad SDKs</strong>
              <span>We never sell your data or track you across apps.</span>
            </div>
            <div className="highlight">
              <small>Privacy by default</small>
              <strong>EXIF &amp; GPS stripped</strong>
              <span>Uploaded photos are re-encoded cleanly to WebP.</span>
            </div>
            <div className="highlight">
              <small>Full control</small>
              <strong>In-app deletion</strong>
              <span>Delete your account anytime inside the app or by email.</span>
            </div>
          </div>

          <section id="overview" className="policy-card">
            <h2>
              <span>1</span>Overview
            </h2>
            <p>
              Welcome to <strong>{BUSINESS.legalName}</strong>, a sole proprietorship
              legally registered in India as <strong>{BUSINESS.legalName}</strong> (Udyam
              Registration No. <code>{BUSINESS.udyamNumber}</code>, Proprietor:{' '}
              <strong>{BUSINESS.proprietor}</strong>, hereinafter &ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;). This Privacy Policy explains how we
              handle information when you use the Innings HQ mobile application, live
              scoring tools, real-time scoreboard overlays, and related services
              (collectively, the &ldquo;Service&rdquo;).
            </p>
            <p>
              By creating an account or using Innings HQ, you agree to the practices
              described in this Privacy Policy. If you do not agree, please do not use the
              Service.
            </p>
            <div className="policy-note is-lime">
              <strong>Short version:</strong> We only collect information needed to verify
              your account, run cricket tournaments and live scoreboards, and let organizers
              broadcast matches to YouTube Live. We do <strong>not</strong> run third-party
              advertising networks, sell personal data, or collect precise GPS location.
            </div>
          </section>

          <section id="data-collected" className="policy-card">
            <h2>
              <span>2</span>Information We Collect
            </h2>
            <p>
              Depending on whether you use Innings HQ as a <strong>Viewer/Player</strong>{' '}
              or a <strong>Tournament Creator/Organizer</strong>, we collect the following
              categories of information:
            </p>
            <div className="table-wrap">
              <table className="policy-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Examples</th>
                    <th>Purpose</th>
                    <th>Required?</th>
                  </tr>
                </thead>
                <tbody>
                  {COLLECTED_DATA_ROWS.map((row) => (
                    <tr key={row.category}>
                      <td>
                        <strong>{row.category}</strong>
                      </td>
                      <td>{row.examples}</td>
                      <td>{row.purpose}</td>
                      <td>{row.required}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>What we do not collect</h3>
            <ul>
              <li>
                <strong>No precise or background GPS location</strong> (venues are entered
                as plain text only).
              </li>
              <li>
                <strong>No phone contacts scanning</strong> (organizers enter player phone
                numbers manually).
              </li>
              <li>
                <strong>No advertising IDs or cross-app tracking.</strong>
              </li>
              <li>
                <strong>No payment card or banking information</strong> within the app.
              </li>
              <li>
                <strong>No EXIF, GPS, or camera metadata</strong> in uploaded images — our
                backend strips metadata during WebP optimization.
              </li>
            </ul>
          </section>

          <section id="permissions" className="policy-card">
            <h2>
              <span>3</span>Device Permissions We Request
            </h2>
            <p>Innings HQ requests permissions only when you use the corresponding feature:</p>
            <ul>
              <li>
                <strong>Internet:</strong> Required to authenticate, load tournaments, sync
                live WebSocket scoreboards, and watch embedded streams.
              </li>
              <li>
                <strong>Camera:</strong> Used only when broadcasting a live match or taking
                a photo for a profile, team crest, or tournament logo.
              </li>
              <li>
                <strong>Microphone:</strong> Used only during live match broadcasts to
                capture commentary and ambient audio.
              </li>
              <li>
                <strong>Notifications:</strong> Used on Android to display the active
                foreground-service notification while broadcasting so you can safely manage
                and stop the stream.
              </li>
              <li>
                <strong>Keep Screen Awake:</strong> Prevents the screen from sleeping during
                an active live broadcast.
              </li>
              <li>
                <strong>Photo Library:</strong> Accessed only when you choose to pick a
                profile photo, tournament logo, or team crest.
              </li>
            </ul>
            <p>
              You can revoke any optional permission anytime in your device&apos;s Settings.
            </p>
          </section>

          <section id="how-we-use" className="policy-card">
            <h2>
              <span>4</span>How We Use Your Information
            </h2>
            <ul>
              <li>
                To verify your identity with single-use SMS OTP codes and keep your
                session signed in securely.
              </li>
              <li>
                To create and manage tournaments, teams, rosters, fixtures, and real-time
                ball-by-ball scorecards.
              </li>
              <li>
                To calculate standings, Net Run Rate (NRR), MVP points, awards, and player
                career statistics.
              </li>
              <li>
                To deliver real-time match updates via WebSockets and public scoreboard
                overlays for broadcasters.
              </li>
              <li>
                To enable live broadcasting from the organizer&apos;s device directly to
                YouTube Live via RTMPS.
              </li>
              <li>
                To optimize uploaded profile photos, logos, and crests and remove unused
                files automatically when replaced.
              </li>
              <li>
                To prevent spam, brute-force OTP attempts, unauthorized access, and abuse
                through rate limiting and server-side validation.
              </li>
            </ul>
            <p>
              <strong>Organizer responsibility for player phone numbers:</strong> If you are
              a tournament organizer adding players by name and phone number, you confirm
              that you have their permission to include their details on the roster.
            </p>
          </section>

          <section id="sharing" className="policy-card">
            <h2>
              <span>5</span>How We Share Information &amp; Service Providers
            </h2>
            <p>
              We <strong>do not sell, rent, or trade</strong> your personal information. We
              share data only in the following cases:
            </p>
            <h3>Public tournament information</h3>
            <p>
              When a tournament is marked <strong>Published</strong> by its organizer,
              tournament details, team names/crests, player <em>names</em> and roles (not
              player phone numbers), schedules, scorecards, standings, statistics, and
              public scoreboard overlays are visible to app users and viewers of shared
              overlay links. <strong>Draft</strong> tournaments remain private to the
              organizer.
            </p>
            <h3>Trusted infrastructure &amp; service providers</h3>
            <ul>
              <li>
                <strong>Supabase (PostgreSQL &amp; Object Storage):</strong> Hosts our
                database over strict TLS and stores optimized WebP images. Avatar paths use
                a one-way SHA-256 hash so phone numbers never appear in image URLs.
              </li>
              <li>
                <strong>Railway:</strong> Hosts the INNINGS HQ backend API and real-time
                WebSocket servers over HTTPS/WSS.
              </li>
              <li>
                <strong>Redis:</strong> Used for short-lived caching, rate limiting, and
                real-time WebSocket pub/sub coordination.
              </li>
              <li>
                <strong>Vercel:</strong> Hosts our website and read-only scoreboard overlay
                page.
              </li>
              <li>
                <strong>StartMessaging (SMS OTP delivery):</strong> Receives your Indian
                (+91) mobile number and a one-time verification code solely to deliver your
                login OTP via SMS.
              </li>
              <li>
                <strong>Google / YouTube:</strong> Used for live video broadcasting and
                embedded video playback (see Section 6).
              </li>
            </ul>
            <h3>Legal requirements</h3>
            <p>
              We may disclose information if required by applicable law, valid court order,
              or to protect the rights, safety, and security of users and the Service.
            </p>
          </section>

          <section id="youtube" className="policy-card">
            <h2>
              <span>6</span>YouTube Live &amp; Third-Party Content
            </h2>
            <p>
              When an organizer starts a live broadcast, video and audio transmit directly
              from the organizer&apos;s device to YouTube over encrypted{' '}
              <code>rtmps://</code>. When a viewer opens a match with a linked YouTube Live
              stream, the video plays inside an embedded YouTube player.
            </p>
            <ul>
              <li>
                <a
                  href="https://www.youtube.com/t/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Privacy Policy
                </a>
              </li>
            </ul>
            <p>
              If an organizer manually saves a YouTube stream key, it stays exclusively on
              that device inside hardware-backed{' '}
              <strong>Android Keystore / iOS Keychain</strong>, is never stored in our
              database, and is redacted from diagnostic logs.
            </p>
          </section>

          <section id="security" className="policy-card">
            <h2>
              <span>7</span>Security &amp; Local Storage
            </h2>
            <ul>
              <li>
                <strong>Encryption in transit:</strong> HTTPS for APIs, WSS for live score
                feeds, strict TLS for PostgreSQL, and RTMPS for live video.
              </li>
              <li>
                <strong>Token &amp; OTP protection:</strong> OTP codes are stored as
                HMAC-SHA256 digests with a 5-minute expiry and 5-attempt limit. Access
                tokens expire after 15 minutes and rotate with hashed 30-day refresh tokens.
              </li>
              <li>
                <strong>Local device storage:</strong> Session tokens are stored via MMKV;
                YouTube stream keys stay in Android Keystore / iOS Keychain; Android cloud
                backups are disabled.
              </li>
              <li>
                <strong>Image sanitization:</strong> Uploaded images are validated, resized,
                converted to WebP, and stripped of EXIF/GPS/XMP metadata before storage.
              </li>
              <li>
                <strong>Access controls:</strong> Strict server-side ownership checks ensure
                only tournament creators can edit rosters, score matches, manage stream
                sessions, or view draft tournaments.
              </li>
            </ul>
          </section>

          <section id="retention" className="policy-card">
            <h2>
              <span>8</span>Data Retention
            </h2>
            <ul>
              <li>
                <strong>Active accounts:</strong> Retained while your account stays active.
              </li>
              <li>
                <strong>OTP codes:</strong> Expire automatically after{' '}
                <strong>5 minutes</strong> and are removed after verification or cleanup.
              </li>
              <li>
                <strong>Login sessions:</strong> Access tokens expire in 15 minutes; refresh
                tokens expire after 30 days of inactivity and are revoked immediately on
                sign-out or account deletion.
              </li>
              <li>
                <strong>Replaced images:</strong> Previous avatars, logos, and crests are
                deleted from storage when replaced.
              </li>
              <li>
                <strong>Short-lived caches &amp; rate limits:</strong> Expire automatically
                between seconds and 24 hours.
              </li>
              <li>
                <strong>Live broadcasts:</strong> Raw video/audio is never stored by INNINGS
                HQ. Broadcasts saved on YouTube follow your YouTube channel&apos;s settings.
              </li>
            </ul>
          </section>

          <section id="account-deletion" className="policy-card is-deletion">
            <h2>
              <span>9</span>Account &amp; Data Deletion
            </h2>
            <p>
              You can delete your INNINGS HQ account and associated personal data at any
              time — <strong>directly inside the app</strong> or by email request below.
            </p>

            <h3>Option A: Delete inside the app</h3>
            <ol className="step-list">
              <li>
                <span className="step-badge">1</span>
                <div>
                  Open <strong>Innings HQ</strong> and sign in with your mobile number.
                </div>
              </li>
              <li>
                <span className="step-badge">2</span>
                <div>
                  Open the <strong>Profile</strong> tab.
                </div>
              </li>
              <li>
                <span className="step-badge">3</span>
                <div>
                  Under <strong>Account</strong>, tap <strong>Delete Account</strong>.
                </div>
              </li>
              <li>
                <span className="step-badge">4</span>
                <div>
                  Review the confirmation notice and confirm permanent deletion.
                </div>
              </li>
            </ol>

            <h3>Option B: Request deletion without opening the app</h3>
            <p>
              If you have uninstalled the app or cannot sign in, email us with the subject{' '}
              <strong>&ldquo;Account Deletion Request — INNINGS HQ&rdquo;</strong> and
              include your registered mobile number (e.g., <code>+91XXXXXXXXXX</code>). We
              will verify ownership before processing deletion.
            </p>
            <div className="policy-note is-danger">
              <strong>Deletion request email: </strong>
              <a href={DELETION_MAILTO}>{BUSINESS.email}</a>
            </div>

            <h3>What gets deleted vs. retained</h3>
            <div className="table-wrap">
              <table className="policy-table">
                <thead>
                  <tr>
                    <th>Data Type</th>
                    <th>Action Upon Deletion</th>
                    <th>Timeframe</th>
                  </tr>
                </thead>
                <tbody>
                  {DELETION_TABLE_ROWS.map((row) => (
                    <tr key={row.dataType}>
                      <td>
                        <strong>{row.dataType}</strong>
                      </td>
                      <td>{row.action}</td>
                      <td>{row.timeframe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>YouTube note:</strong> Deleting your INNINGS HQ account does{' '}
              <em>not</em> delete your Google account or videos hosted on YouTube. Manage
              those directly in{' '}
              <a
                href="https://studio.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube Studio
              </a>
              .
            </p>
          </section>

          <section id="rights" className="policy-card">
            <h2>
              <span>10</span>Your Privacy Rights
            </h2>
            <p>
              Depending on your jurisdiction (including India&apos;s Digital Personal Data
              Protection Act, 2023 (DPDP Act)), you may have the right to:
            </p>
            <ul>
              <li>Access and review personal data linked to your account.</li>
              <li>Correct your display name and profile photo inside the app.</li>
              <li>Delete your account and personal data (see Section 9).</li>
              <li>Withdraw optional device permissions in your phone settings.</li>
              <li>Raise a grievance using the contact details in Section 13.</li>
            </ul>
          </section>

          <section id="children" className="policy-card">
            <h2>
              <span>11</span>Children&apos;s Privacy
            </h2>
            <p>
              Innings HQ is intended for general audiences and is{' '}
              <strong>not directed at children under 13</strong> (or the minimum digital
              consent age in your region). We do not knowingly collect personal information
              from children without verifiable parental consent. Parents or guardians can
              request removal by emailing{' '}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
            </p>
          </section>

          <section id="changes" className="policy-card">
            <h2>
              <span>12</span>Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy as Innings HQ evolves. Material changes will
              update the <strong>Last Updated</strong> date at the top of this page and,
              where appropriate, be communicated inside the app before taking effect.
            </p>
          </section>

          <section id="contact" className="policy-card">
            <h2>
              <span>13</span>Contact Us
            </h2>
            <p>
              For privacy inquiries, grievances, or account deletion requests, please
              contact our Privacy / Grievance Officer using the registered business details
              below:
            </p>
            <div className="policy-contact-grid">
              <div>
                <small>Legal Business Name</small>
                <strong>{BUSINESS.legalName}</strong>
              </div>
              <div>
                <small>Business Type &amp; Proprietor</small>
                <strong>
                  {BUSINESS.entityType} — {BUSINESS.proprietor}
                </strong>
              </div>
              <div>
                <small>Udyam Registration No.</small>
                <strong className="tabular">{BUSINESS.udyamNumber}</strong>
              </div>
              <div>
                <small>Support &amp; Privacy Email</small>
                <strong>
                  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                </strong>
              </div>
              <div>
                <small>Business Phone</small>
                <strong className="tabular">
                  <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
                </strong>
              </div>
              <div>
                <small>Registered Address</small>
                <strong>{BUSINESS.fullAddress}</strong>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
