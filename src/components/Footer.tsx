import Logo from './Logo';

const Footer = () => (
  <footer className="bg-gold pb-10 text-ink">
    <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-6">
      <p className="flex items-center gap-3">
        <Logo className="h-5 w-auto" />© 2026 Ziad Elbadawi
      </p>
      <a href="#top" className="link-bar py-1 font-medium">
        Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
