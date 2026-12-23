/** The ZE mark, redrawn as vector from public/assets/logo.png. */
const Logo = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 702 466" className={className} fill="currentColor" aria-hidden="true">
    <path d="M0 0H597L410 187H702V280H317L224 373H702V466H0L371 94H93V187H211L118 280H0Z" />
    <path d="M663 0H702V94H569Z" />
  </svg>
);

export default Logo;
