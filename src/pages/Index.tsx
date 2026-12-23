import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import LiveSites from '@/components/LiveSites';
import Plugins from '@/components/Plugins';
import Background from '@/components/Background';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => (
  <>
    <SiteHeader />
    <main id="main">
      <Hero />
      <Work />
      <LiveSites />
      <Plugins />
      <Background />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
