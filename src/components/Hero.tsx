import SystemStack from './SystemStack';
import { defaultWhatsapp } from '@/data/site';

const Hero = () => (
  <section id="top" className="hero overflow-hidden bg-gold text-ink">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1 className="display">
          I build the systems businesses run&nbsp;on.
        </h1>
        <p className="mt-7 max-w-[34ch] text-xl leading-snug">
          Full-stack developer, from the database to the server it runs on. This is a rehabilitation
          centre’s portal I built, taken apart.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#latest" className="btn btn-ink">
            See the latest sites
          </a>
          <a href={defaultWhatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            Message me on WhatsApp
          </a>
        </div>
      </div>
      <SystemStack />
    </div>
  </section>
);

export default Hero;
