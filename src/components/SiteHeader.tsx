import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { defaultWhatsapp } from '@/data/site';

const links = [
  ['Latest', '#latest'],
  ['Systems', '#projects'],
  ['Earlier sites', '#live'],
  ['Plugins', '#plugins'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-gold text-ink">
      <a
        href="#main"
        className="absolute left-4 top-2 z-10 -translate-y-20 bg-ink px-4 py-2 text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 whitespace-nowrap font-bold">
          <Logo className="h-6 w-auto" />
          <span className="max-[439px]:sr-only">Ziad Elbadawi</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="link-bar font-medium">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={defaultWhatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ink btn-sm">
            WhatsApp
          </a>
          <button
            ref={toggle}
            type="button"
            className="btn btn-line btn-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t-2 border-ink bg-gold pb-6 pt-3 shadow-2xl lg:hidden"
      >
        <div className="wrap flex flex-col">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="display py-2.5 text-3xl">
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
