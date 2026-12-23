import { useEffect, useRef, useState } from 'react';
import type { LatestSite } from '@/data/latest';

/** A recording of the live site being scrolled. Loads and plays only while it is on screen. */
const SiteFilm = ({ site, sizes }: { site: LatestSite; sizes: string }) => {
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  /** null until the visitor presses the button; then their choice wins. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const [quiet, setQuiet] = useState(true);

  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setQuiet(matchMedia('(prefers-reduced-motion: reduce)').matches || !!saver?.saveData);
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { threshold: 0.35 },
    );
    if (video.current) io.observe(video.current);
    return () => io.disconnect();
  }, []);

  const wanted = choice ?? !quiet;

  useEffect(() => {
    const el = video.current;
    if (!el || !near) return;
    if (visible && wanted) el.play().catch(() => undefined);
    else el.pause();
  }, [near, visible, wanted]);

  return (
    <div className="film cut">
      <img
        src={site.poster.large}
        srcSet={`${site.poster.small} 720w, ${site.poster.large} 1280w`}
        sizes={sizes}
        width="1280"
        height="800"
        loading="lazy"
        decoding="async"
        alt={`${site.name} website, ${site.what}`}
      />
      <video
        ref={video}
        src={near && (wanted || started) ? site.film : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        data-started={started || undefined}
      />
      <button
        type="button"
        className="film-toggle"
        onClick={() => setChoice(!wanted)}
        aria-label={`${wanted ? 'Pause' : 'Play'} the ${site.name} recording`}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
          {wanted ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
      </button>
    </div>
  );
};

export default SiteFilm;
