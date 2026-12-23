import { useState } from 'react';
import { liveSites } from '@/data/site';

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

const LiveSites = () => {
  const [active, setActive] = useState(0);
  const site = liveSites[active];

  return (
    <section id="live" className="section bg-fog">
      <div className="wrap">
        <h2 className="display section-title max-w-[14ch]">All of these are live right now</h2>
        <p className="mt-5 max-w-[48ch] text-lg text-mute">
          Skincare, healthcare, education and security companies in Egypt, the Gulf and the UK. Open
          any of them.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <ul className="border-t-2 border-ink">
            {liveSites.map((s, i) => (
              <li key={s.url} className="border-b border-ink/20">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-row"
                  data-on={i === active || undefined}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  {s.thumb && (
                    <img src={s.thumb} alt="" width="800" height="500" loading="lazy" className="site-thumb" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-bold leading-tight">{s.name}</span>
                    <span className="mt-0.5 block text-mute">{s.what}</span>
                  </span>
                  <span className="site-host">{host(s.url)}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block" aria-hidden="true">
            <div className="site-preview cut">
              {site.long || site.thumb ? (
                <img
                  key={site.url}
                  src={site.long ?? site.thumb}
                  alt=""
                  loading="lazy"
                  className={site.long ? 'pan' : ''}
                />
              ) : (
                <p className="display p-10 text-4xl">{host(site.url)}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveSites;
