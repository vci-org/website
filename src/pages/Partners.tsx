import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, MapPin, Search, X } from 'lucide-react';
import { Container, PageHeader } from '../components/Shared';
import { ASSOCIATIONS } from '../data/associations';
import { MAP_VIEWBOX, PROVINCES } from '../data/provincePaths';
import type { Association } from '../types';

const CATEGORIES: Record<string, { fg: string; bg: string }> = {
  'Ambiente e Natura': { fg: '#2F6B45', bg: '#E4F1E8' },
  'Agricoltura e Cibo': { fg: '#7A4E00', bg: '#FBEFD5' },
  'Sociale e Diritti': { fg: '#A3213A', bg: '#FBE4E8' },
  'Cultura e Creatività': { fg: '#5E3794', bg: '#EFE7F8' },
  'Economia e Politica': { fg: '#0B4F7A', bg: '#E3EFF7' },
};
const FALLBACK_CATEGORY = { fg: '#4A524E', bg: '#F2EEE5' };
const categoryStyle = (category: string) => CATEGORIES[category] ?? FALLBACK_CATEGORY;

const TINTS = ['#E3EEF6', '#BCD7EA', '#8DBADB', '#4F93C4'];
const tintFor = (count: number) => TINTS[count >= 12 ? 3 : count >= 8 ? 2 : count >= 4 ? 1 : 0];

const provinceName = (code: string) => PROVINCES.find(p => p.code === code)?.name ?? '';

// "Bassano del Grappa (VI)" -> { code: 'VI', town: 'Bassano del Grappa' }
const parseLocation = (label: string) => {
  const code = label.match(/\(([A-Z]{2})\)/)?.[1] ?? '';
  const town = label.replace(/\([A-Z]{2}\)/, '').trim();
  return { code, town };
};

const placeLabel = (a: Association) => {
  const { code, town } = parseLocation(a.locationLabel);
  if (!code) return 'Località da completare';
  return town ? `${town} (${code})` : `Provincia di ${provinceName(code)}`;
};

// "Instagram: https://… Facebook: https://…" -> [{ label, url }]
const parseSocials = (socials: string) =>
  Array.from(socials.matchAll(/([A-Za-z]+):\s*(https?:\/\/\S+)/g), m => ({ label: m[1], url: m[2] }));

const parseWebsites = (website: string) =>
  website
    .split(/\s+|\\n/)
    .map(url => url.trim())
    .filter(Boolean)
    .map(url => (url.startsWith('http') ? url : `https://${url}`));

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const AssociationDialog: React.FC<{ association: Association; onClose: () => void }> = ({ association, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const style = categoryStyle(association.category);
  const websites = parseWebsites(association.website);
  const socials = parseSocials(association.socials);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-vci-ink/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="associazione-titolo"
        className="rise relative w-full sm:max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-t-[28px] sm:rounded-[28px] p-7 md:p-10 shadow-2xl"
        style={{ animationDuration: '.45s' }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Chiudi"
          className="absolute top-5 right-5 w-11 h-11 rounded-full bg-vci-chip flex items-center justify-center hover:bg-vci-line"
        >
          <X size={20} />
        </button>
        <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: style.bg, color: style.fg }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: style.fg }} aria-hidden="true" />
          {association.category || 'Ambito non indicato'}
        </span>
        <h2 id="associazione-titolo" className="font-display font-bold text-3xl mt-3 pr-12 leading-tight">{association.name}</h2>
        <p className="mt-2 flex items-center gap-2 text-vci-muted">
          <MapPin size={16} aria-hidden="true" /> {placeLabel(association)}
        </p>
        <p className="mt-6 text-sm text-vci-subtle">
          Incontrata durante l'edizione <strong className="text-vci-ink">{association.edition}</strong> del cammino.
        </p>

        {(websites.length > 0 || socials.length > 0) && (
          <div className="mt-6 pt-6 border-t border-vci-line flex flex-col gap-2.5">
            {websites.map(url => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-vci-blue break-all">
                <ExternalLink size={16} className="shrink-0" aria-hidden="true" /> {displayUrl(url)}
              </a>
            ))}
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {socials.map(social => (
                  <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full border border-vci-line2 text-sm font-semibold hover:bg-vci-chip">
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
        <p className="text-xs text-vci-subtle mt-8">Non mostriamo email o numeri di telefono per motivi di privacy.</p>
      </div>
    </div>
  );
};

export const Partners: React.FC = () => {
  const [query, setQuery] = useState('');
  const [province, setProvince] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<Association | null>(null);

  const matchesQuery = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (a: Association) =>
      !needle ||
      `${a.name} ${a.locationLabel} ${provinceName(parseLocation(a.locationLabel).code)}`.toLowerCase().includes(needle);
  }, [query]);
  const matchesCategory = (a: Association) => !category || a.category === category;
  const matchesProvince = (a: Association) => !province || parseLocation(a.locationLabel).code === province;

  const inScope = ASSOCIATIONS.filter(a => matchesQuery(a) && matchesProvince(a));
  const list = inScope
    .filter(matchesCategory)
    .sort((a, b) => {
      const missingA = parseLocation(a.locationLabel).code ? 0 : 1;
      const missingB = parseLocation(b.locationLabel).code ? 0 : 1;
      return missingA - missingB || a.name.localeCompare(b.name, 'it');
    });

  const provinceCounts = Object.fromEntries(
    PROVINCES.map(p => [
      p.code,
      ASSOCIATIONS.filter(a => parseLocation(a.locationLabel).code === p.code && matchesCategory(a) && matchesQuery(a)).length,
    ]),
  );

  const toggleProvince = (code: string) => setProvince(current => (current === code ? null : code));
  const resetFilters = () => {
    setProvince(null);
    setCategory(null);
    setQuery('');
  };

  const chips = [{ key: null as string | null, label: 'Tutti gli ambiti', dot: '#1A2420' }].concat(
    Object.entries(CATEGORIES).map(([key, value]) => ({ key, label: key, dot: value.fg })),
  );

  return (
    <>
      <PageHeader eyebrow="Rete associativa" title="Le realtà che abbiamo incontrato camminando.">
        <dl className="flex gap-8">
          {[
            [ASSOCIATIONS.length, 'realtà'],
            [PROVINCES.length, 'province'],
            [Object.keys(CATEGORIES).length, 'ambiti'],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-vci-muted">{label}</dt>
              <dd className="font-display font-bold text-[40px] leading-none">{value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <Container className="pt-8 md:pt-12 pb-20 md:pb-24 grid gap-10 items-start lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* --- MAP --- */}
        <div className="w-full max-w-[560px] mx-auto lg:max-w-none lg:sticky lg:top-24">
          <div className="rise bg-white border border-vci-line rounded-[32px] p-5 md:p-6" style={{ animationDelay: '.2s' }}>
            <div className="flex items-center justify-between gap-3 mb-2 min-h-[40px]">
              <p className="font-semibold">Scegli una provincia</p>
              {province && (
                <button type="button" onClick={() => setProvince(null)} className="px-4 py-2 rounded-full bg-vci-chip text-sm font-semibold hover:bg-vci-line">
                  Tutto il Veneto
                </button>
              )}
            </div>
            <div className="relative w-full" style={{ aspectRatio: `${MAP_VIEWBOX.width} / ${MAP_VIEWBOX.height}` }}>
              <svg viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
                {PROVINCES.map(p => {
                  const isSelected = province === p.code;
                  const fill = isSelected ? '#F2A524' : province ? '#EEF1F3' : tintFor(provinceCounts[p.code]);
                  return (
                    <path
                      key={p.code}
                      d={p.d}
                      fill={fill}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      strokeLinejoin="round"
                      className="cursor-pointer transition-[fill,opacity] duration-500 hover:opacity-80"
                      onClick={() => toggleProvince(p.code)}
                    />
                  );
                })}
              </svg>
              {PROVINCES.map(p => {
                const isSelected = province === p.code;
                const count = provinceCounts[p.code];
                return (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => toggleProvince(p.code)}
                    aria-pressed={isSelected}
                    aria-label={`${p.name}: ${count} realtà`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 sm:gap-1.5 rounded-full pl-2 pr-1 py-1 sm:pl-3 sm:pr-1.5 sm:py-1.5 text-[11px] sm:text-[13px] font-semibold whitespace-nowrap shadow-[0_6px_18px_rgba(26,36,32,0.16)] transition-[transform,background-color,color] duration-300 hover:scale-105 ${
                      isSelected ? 'bg-vci-ink text-white scale-105 z-10' : 'bg-white text-vci-ink'
                    }`}
                    style={{ left: `${(p.label.x / MAP_VIEWBOX.width) * 100}%`, top: `${(p.label.y / MAP_VIEWBOX.height) * 100}%` }}
                  >
                    {p.name}
                    <span className={`min-w-[18px] h-[18px] sm:min-w-[22px] sm:h-[22px] px-1 sm:px-1.5 rounded-full inline-flex items-center justify-center text-[10px] sm:text-xs font-bold text-vci-ink ${isSelected ? 'bg-vci-amber' : 'bg-vci-chip'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2.5 mt-3 text-[13px] text-vci-muted" aria-hidden="true">
              <span>Meno realtà</span>
              <span className="flex gap-0.5">
                {TINTS.map(tint => <span key={tint} className="w-7 h-2.5 rounded-sm" style={{ background: tint }} />)}
              </span>
              <span>Più realtà</span>
            </div>
          </div>
        </div>

        {/* --- FILTERS + LIST --- */}
        <div className="min-w-0">
          <label htmlFor="cerca-realta" className="block text-sm font-semibold mb-2">Cerca per nome o località</label>
          <div className="relative">
            <Search size={20} className="absolute left-[18px] top-1/2 -translate-y-1/2 text-vci-subtle" aria-hidden="true" />
            <input
              id="cerca-realta"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Es. Vicenza, Banca Etica, orti…"
              className="w-full rounded-full border border-vci-line2 bg-white pl-12 pr-5 py-3.5 text-base focus:outline-none focus:border-vci-blue focus:ring-2 focus:ring-vci-blue/20"
            />
          </div>
          <div role="group" aria-label="Filtra per ambito" className="flex flex-wrap gap-2 mt-4">
            {chips.map(chip => {
              const isOn = category === chip.key;
              const count = chip.key ? inScope.filter(a => a.category === chip.key).length : inScope.length;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setCategory(chip.key)}
                  aria-pressed={isOn}
                  className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-full border text-sm font-semibold transition-colors ${
                    isOn ? 'bg-vci-ink text-white border-vci-ink' : 'bg-white text-vci-ink border-vci-line2 hover:bg-vci-chip'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full" style={{ background: isOn ? '#FFFFFF' : chip.dot }} aria-hidden="true" />
                  {chip.label}
                  <span className="opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-baseline justify-between gap-3 mt-8 mb-4">
            <h2 className="font-display font-bold text-3xl">{province ? `Provincia di ${provinceName(province)}` : 'Tutto il Veneto'}</h2>
            <p className="text-vci-muted text-[15px] shrink-0" aria-live="polite">{list.length} realtà</p>
          </div>

          {list.length === 0 ? (
            <div className="bg-white border border-dashed border-vci-line2 rounded-[24px] p-10 text-center text-vci-muted">
              Nessuna realtà corrisponde a questi filtri.{' '}
              <button type="button" onClick={resetFilters} className="font-semibold text-vci-blue underline">Azzera i filtri</button>
            </div>
          ) : (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-3.5">
              {list.map(association => {
                const style = categoryStyle(association.category);
                const hasPlace = Boolean(parseLocation(association.locationLabel).code);
                return (
                  <li key={association.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(association)}
                      className="lift rise w-full h-full text-left bg-white border border-vci-line rounded-[22px] p-5 flex flex-col gap-2.5"
                      style={{ animationDuration: '.6s' }}
                    >
                      <span className="self-start inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: style.bg, color: style.fg }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: style.fg }} aria-hidden="true" />
                        {association.category || 'Ambito non indicato'}
                      </span>
                      <span className="font-display text-[19px] font-bold leading-tight">{association.name}</span>
                      <span className={`mt-auto flex items-center gap-1.5 text-sm ${hasPlace ? 'text-vci-muted' : 'text-[#A3213A]'}`}>
                        <MapPin size={14} aria-hidden="true" /> {placeLabel(association)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Container>

      {selected && <AssociationDialog association={selected} onClose={() => setSelected(null)} />}
    </>
  );
};
