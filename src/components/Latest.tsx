import type { ReactNode } from 'react';
import SiteFilm from './SiteFilm';
import { latest, type LatestSite } from '@/data/latest';

const Facts = ({ site, dark }: { site: LatestSite; dark?: boolean }) => (
  <div>
    <h4 className="display text-3xl md:text-4xl">{site.name}</h4>
    <p className="mt-2 font-semibold">{site.what}</p>
    <p className={`mt-4 max-w-[52ch] ${dark ? 'text-white/80' : 'text-ink/80'}`}>{site.summary}</p>
    <p className={`mt-4 ${dark ? 'text-white/80' : 'text-ink/80'}`}>Built with {site.stack}.</p>
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn mt-6 ${dark ? 'btn-gold' : 'btn-ink'}`}
    >
      Open {site.name}
    </a>
  </div>
);

const Wide = ({ site, dark, flip }: { site: LatestSite; dark?: boolean; flip?: boolean }) => (
  <article
    className={`grid items-end gap-8 lg:gap-14 ${flip ? 'lg:grid-cols-[1fr_1.6fr]' : 'lg:grid-cols-[1.9fr_1fr]'}`}
  >
    <div className={flip ? 'lg:order-last' : undefined}>
      <SiteFilm site={site} sizes="(min-width: 1024px) 60vw, 92vw" />
    </div>
    <Facts site={site} dark={dark} />
  </article>
);

const Pair = ({ sites, dark }: { sites: LatestSite[]; dark?: boolean }) => (
  <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:mt-24">
    {sites.map((site) => (
      <article key={site.url} className="flex flex-col gap-7">
        <SiteFilm site={site} sizes="(min-width: 768px) 45vw, 92vw" />
        <Facts site={site} dark={dark} />
      </article>
    ))}
  </div>
);

const Band = ({ title, note, className, children }: { title: string; note?: ReactNode; className: string; children: ReactNode }) => (
  <div className={`py-16 md:py-24 ${className}`}>
    <div className="wrap">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-t-2 border-current pt-5">
        <h3 className="display text-2xl md:text-3xl">{title}</h3>
        {note && <p className="max-w-[46ch]">{note}</p>}
      </div>
      {children}
    </div>
  </div>
);

const Latest = () => (
  <section id="latest">
    <div className="bg-white py-20 md:py-28">
      <div className="wrap">
        <h2 className="display section-title max-w-[13ch]">The newest sites move as you scroll</h2>
        <p className="mt-5 max-w-[50ch] text-lg text-mute">
          Eight sites, all built since September 2026. These are recordings, so open one and scroll it
          yourself.
        </p>
      </div>
    </div>

    <Band title="Stores" className="bg-fog">
      <Wide site={latest.oneplace} />
      <div className="mt-20 lg:mt-28">
        <Wide site={latest.toys} flip />
      </div>
    </Band>

    <Band
      title="Restaurants and cafés"
      note="One client and three sites, sharing one codebase in Arabic and English."
      className="bg-ink text-white"
    >
      <Wide site={latest.mas} dark />
      <Pair sites={[latest.covy, latest.aroma]} dark />
    </Band>

    <Band title="Industry" className="bg-fog">
      <Wide site={latest.stash} />
      <Pair sites={[latest.energy, latest.vision]} />
    </Band>
  </section>
);

export default Latest;
