import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/business';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  const isLight = tone === 'light';
  return (
    <Link
      to="/"
      className="brand-link"
      aria-label={`${BUSINESS.legalName} home`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        textDecoration: 'none',
        color: isLight ? '#FFFFFF' : 'var(--color-indigo)',
        flexShrink: 0,
      }}
    >
      <img
        src="/assets/app-icon-256.png"
        alt=""
        width={34}
        height={34}
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          objectFit: 'cover',
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 16.5,
          letterSpacing: '0.01em',
          lineHeight: 1,
        }}
      >
        {BUSINESS.legalName}
      </span>
    </Link>
  );
}
