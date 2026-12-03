import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Mail, MapPin } from 'lucide-react';
import { SiInstagram } from '@icons-pack/react-simple-icons';
import { NAV_ITEMS } from '../constants';
import { Container } from './Shared';
import { btn } from '../utils';
import LogoMain from '../assets/VCI LOGO.png';

const NAV_LINKS = NAV_ITEMS.filter(item => item.path !== '/' && item.path !== '/partecipa');

const Brand: React.FC = () => (
  <Link to="/" className="flex items-center gap-3 text-vci-ink" aria-label="Veneto Comunità Itinerante, home">
    <img src={LogoMain} alt="" className="h-10 w-auto" loading="eager" decoding="async" />
    <span className="font-display font-bold text-[17px] leading-[1.1]">
      Veneto Comunità
      <br />
      <span className="font-medium text-vci-subtle">Itinerante</span>
    </span>
  </Link>
);

const Header: React.FC = () => {
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so it closes by itself on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname;
  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[15px] font-medium pb-0.5 border-b-2 transition-colors ${
      isActive ? 'border-vci-amber text-vci-ink' : 'border-transparent text-vci-ink/80 hover:text-vci-ink'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-vci-paper/85 backdrop-blur-md border-b border-vci-line">
      <Container className="flex items-center justify-between gap-6 h-[72px]">
        <Brand />

        <nav aria-label="Principale" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map(item => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/partecipa" className={`${btn.dark} !min-h-[44px] !px-5 !py-2.5 text-[15px] hidden sm:inline-flex`}>
            Partecipa
          </Link>
          <button
            type="button"
            className="lg:hidden w-11 h-11 rounded-full border border-vci-line2 bg-white flex items-center justify-center"
            onClick={() => setOpenOn(isOpen ? null : pathname)}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {isOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className="lg:hidden absolute top-full inset-x-0 bg-vci-paper border-b border-vci-line shadow-xl"
        >
          <Container className="py-4 flex flex-col gap-1">
            {NAV_ITEMS.filter(item => item.path !== '/partecipa').map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `font-display text-2xl font-bold py-3 px-3 rounded-2xl ${
                    isActive ? 'bg-vci-amberSoft text-vci-amberText' : 'text-vci-ink hover:bg-vci-chip'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/partecipa" className={`${btn.primary} mt-3 w-full`}>
              Partecipa
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="border-t border-vci-line pt-14 pb-10 bg-vci-paper">
    <Container>
      <div className="flex flex-wrap justify-between gap-10">
        <div className="flex-[1_1_280px] max-w-[360px]">
          <Brand />
          <p className="mt-4 text-vci-muted leading-relaxed text-[15px]">
            Camminiamo per conoscere, incontrare, unire persone e territori. Il movimento che rallenta per andare lontano.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-14 gap-y-8 text-[15px]">
          <div className="flex flex-col gap-2.5">
            <span className="font-semibold">Esplora</span>
            <Link to="/chi-siamo" className="text-vci-muted hover:text-vci-ink">Chi siamo</Link>
            <Link to="/progetti" className="text-vci-muted hover:text-vci-ink">Progetti</Link>
            <Link to="/associazioni" className="text-vci-muted hover:text-vci-ink">Rete associativa</Link>
            <Link to="/diario" className="text-vci-muted hover:text-vci-ink">Diario itinerante</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-semibold">Info</span>
            <Link to="/info" className="text-vci-muted hover:text-vci-ink">Domande frequenti</Link>
            <Link to="/partecipa" className="text-vci-muted hover:text-vci-ink">Partecipa</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-semibold">Contatti</span>
            <span className="flex items-center gap-2 text-vci-muted"><MapPin size={16} aria-hidden="true" /> Veneto, Italia</span>
            <a href="mailto:venetocomunitaitinerante@oltrevia.it" className="flex items-center gap-2 text-vci-muted hover:text-vci-ink break-all">
              <Mail size={16} aria-hidden="true" className="shrink-0" /> venetocomunitaitinerante@oltrevia.it
            </a>
            <a
              href="https://www.instagram.com/venetocomunitaitinerante/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-vci-muted hover:text-vci-ink"
            >
              <SiInstagram size={16} aria-hidden="true" /> Instagram
            </a>
          </div>
        </div>
      </div>
      <p className="mt-12 text-[13px] text-vci-subtle">
        © {new Date().getFullYear()} Veneto Comunità Itinerante · Un progetto di Oltrevia
      </p>
    </Container>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col font-sans overflow-x-clip">
    <a
      href="#contenuto"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-vci-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-full"
    >
      Vai al contenuto
    </a>
    <Header />
    <main id="contenuto" className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);
