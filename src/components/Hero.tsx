import HouseWalk from './HouseWalk';
import { defaultWhatsapp } from '@/data/site';

const Hero = () => (
  <section id="top" className="hero overflow-hidden bg-gold text-ink">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1 className="display">
          I build sites you can walk&nbsp;through.
        </h1>
        <p className="mt-7 max-w-[34ch] text-xl leading-snug">
          Full-stack developer, from the database to the server it runs on. This is One Place, a store
          in Egypt where every room sells what is in it.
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
      <HouseWalk />
    </div>
  </section>
);

export default Hero;
