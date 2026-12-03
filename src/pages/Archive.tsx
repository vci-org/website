import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Container, PageHeader } from '../components/Shared';
import { ARCHIVE_EDITIONS } from '../data/archive';
import { ASSOCIATIONS } from '../data/associations';
import type { ArchiveEdition } from '../types';

const associationName = (id: string) => ASSOCIATIONS.find(a => a.id === id)?.name ?? id;

const StageRail: React.FC<{ edition: ArchiveEdition }> = ({ edition }) => {
  const scrollRef = React.useRef<HTMLOListElement>(null);
  const scroll = (direction: -1 | 1) =>
    scrollRef.current?.scrollBy({ left: direction * scrollRef.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-4">
        <p className="text-sm font-semibold text-vci-subtle">{edition.days.length} tappe · scorri per vederle tutte</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label={`Tappe precedenti, ${edition.title}`} className="w-11 h-11 rounded-full border border-vci-line2 bg-white flex items-center justify-center hover:bg-vci-chip">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={`Tappe successive, ${edition.title}`} className="w-11 h-11 rounded-full border border-vci-line2 bg-white flex items-center justify-center hover:bg-vci-chip">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <ol ref={scrollRef} className="scrollbar-none flex gap-3.5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth pb-2" aria-label={`Tappe di ${edition.title}`}>
        {edition.days.map(day => (
          <li key={day.dayNumber} className="snap-start shrink-0 w-[78%] sm:w-[300px] bg-white border border-vci-line rounded-[22px] p-5 flex flex-col">
            <div className="flex items-center gap-3">
              <span className="font-display w-10 h-10 rounded-full bg-vci-amberSoft flex items-center justify-center font-bold" aria-hidden="true">
                {day.dayNumber}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{day.date}</p>
                {day.weekLabel && <p className="text-xs text-vci-subtle">{day.weekLabel}</p>}
              </div>
            </div>
            <p className="font-display font-bold text-xl leading-tight mt-4">
              {day.startPoint} <span className="text-vci-amberText" aria-label="verso">→</span> {day.endPoint}
            </p>
            {day.associationsMet.length > 0 && (
              <div className="mt-4 pt-4 border-t border-vci-line">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-vci-subtle mb-2">Realtà incontrate</p>
                <div className="flex flex-wrap gap-1.5">
                  {day.associationsMet.map(id => (
                    <span key={id} className="px-2.5 py-1 rounded-full bg-vci-chip text-[13px]">{associationName(id)}</span>
                  ))}
                </div>
              </div>
            )}
            {day.gpxUrl && (
              <a href={day.gpxUrl} target="_blank" rel="noopener noreferrer" className="mt-auto pt-4 inline-flex items-center gap-2 text-sm font-semibold text-vci-blue">
                Apri il percorso <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export const Diario: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');

  const years = useMemo(() => Array.from(new Set(ARCHIVE_EDITIONS.map(e => e.year))).sort((a, b) => b - a), []);
  const editions = useMemo(() => {
    const sorted = [...ARCHIVE_EDITIONS].sort((a, b) => b.year - a.year);
    return selectedYear === 'all' ? sorted : sorted.filter(e => e.year === selectedYear);
  }, [selectedYear]);

  const filters: Array<number | 'all'> = ['all', ...years];

  return (
    <>
      <PageHeader
        eyebrow="Diario itinerante"
        title="Ogni tappa, dal 2022 a oggi."
        subtitle="Le prime due edizioni sono durate tre settimane consecutive; dalle successive camminiamo per una settimana."
      />

      <Container className="pt-8 pb-20 md:pb-24">
        <div role="group" aria-label="Filtra per anno" className="flex flex-wrap gap-2 mb-12">
          {filters.map(year => {
            const isOn = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                aria-pressed={isOn}
                className={`min-h-[40px] px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${
                  isOn ? 'bg-vci-ink text-white border-vci-ink' : 'bg-white border-vci-line2 hover:bg-vci-chip'
                }`}
              >
                {year === 'all' ? 'Tutti gli anni' : year}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-20">
          {editions.map(edition => {
            const firstDay = edition.days[0];
            const lastDay = edition.days[edition.days.length - 1];
            const hasProjectPage = edition.id === 'cammino-2026';
            return (
              <article key={edition.id} className="reveal" aria-labelledby={`edizione-${edition.id}`}>
                <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-8 border-b border-vci-line">
                  <div className="flex-[1_1_520px] min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-vci-amber text-xs font-bold tracking-[0.06em]">{edition.year}</span>
                      <span className="text-sm font-semibold text-vci-subtle">{edition.duration}</span>
                    </div>
                    <h2 id={`edizione-${edition.id}`} className="font-display font-bold text-[clamp(30px,4vw,48px)] leading-[1.05] mt-3">{edition.title}</h2>
                    <p className="mt-3 text-lg text-vci-muted leading-relaxed max-w-3xl">{edition.description}</p>
                    {hasProjectPage && (
                      <Link to="/progetti/cammino-2026" className="mt-4 inline-flex items-center gap-2 font-semibold text-vci-blue">
                        Leggi i racconti delle giornate <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  {firstDay && lastDay && (
                    <div className="flex-[0_1_320px] bg-vci-blueSoft rounded-[22px] p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-vci-blue">Percorso</p>
                      <p className="font-display font-bold text-xl mt-2 leading-tight">{firstDay.startPoint} → {lastDay.endPoint}</p>
                      <p className="text-sm text-vci-muted mt-2">{firstDay.date} – {lastDay.date}</p>
                    </div>
                  )}
                </div>
                <StageRail edition={edition} />
              </article>
            );
          })}
        </div>
      </Container>
    </>
  );
};
