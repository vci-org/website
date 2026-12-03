import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Container, RouteBadge, StatusBadge } from '../components/Shared';
import { btn, getProjectKind, getProjectYear } from '../utils';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';

type ProjectGallery = NonNullable<Project['gallery']>;

// A text block whose first line is a title ("5 settembre · Bassano – San Nazario · 11,2 km")
// becomes a timeline step; the parts after the heading become small chips.
const parseStep = (value: string) => {
  const [firstLine, ...rest] = value.split('\n');
  if (rest.length === 0) return null;
  const parts = firstLine.split(' · ').map(part => part.trim());
  if (parts.length === 1) return { eyebrow: '', heading: parts[0], chips: [] as string[], body: rest.join('\n') };
  return { eyebrow: parts[0], heading: parts[1], chips: parts.slice(2), body: rest.join('\n') };
};

const Timeline: React.FC<{ items: string[] }> = ({ items }) => (
  <ol>
    {items.map((value, index) => {
      const step = parseStep(value);
      if (!step) return null;
      const isLast = index === items.length - 1;
      return (
        <li key={value} className="reveal flex gap-5">
          <div className="flex flex-col items-center w-11 shrink-0">
            <span
              className={`reveal-pop font-display w-11 h-11 rounded-full flex items-center justify-center font-bold ${
                isLast ? 'bg-vci-blueTint' : 'bg-vci-amberSoft'
              }`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            {!isLast && <span className="reveal-line flex-1 w-0.5 my-1.5 bg-gradient-to-b from-vci-amber to-vci-line" aria-hidden="true" />}
          </div>
          <div className="flex-1 min-w-0 pb-9">
            {step.eyebrow && (
              <p className="mt-2.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-vci-amberText">{step.eyebrow}</p>
            )}
            <h3 className={`font-display text-2xl font-bold ${step.eyebrow ? 'mt-1' : 'mt-2'}`}>{step.heading}</h3>
            {step.chips.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2.5">
                {step.chips.map(chip => (
                  <span key={chip} className="px-3 py-1 rounded-full bg-vci-chip text-sm font-semibold">{chip}</span>
                ))}
              </div>
            )}
            <p className="mt-2.5 text-vci-muted text-[17px] leading-relaxed whitespace-pre-line">{step.body}</p>
          </div>
        </li>
      );
    })}
  </ol>
);

const PhotoCarousel: React.FC<{ title: string; photos: ProjectGallery }> = ({ title, photos }) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const scroll = (direction: -1 | 1) =>
    scrollRef.current?.scrollBy({ left: direction * (scrollRef.current.clientWidth * 0.8), behavior: 'smooth' });

  return (
    <section aria-labelledby="galleria" className="bg-white border-y border-vci-line py-16 md:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 id="galleria" className="font-display font-bold text-4xl">Galleria</h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Foto precedenti" className="w-11 h-11 rounded-full border border-vci-line2 bg-white flex items-center justify-center hover:bg-vci-chip">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Foto successive" className="w-11 h-11 rounded-full border border-vci-line2 bg-white flex items-center justify-center hover:bg-vci-chip">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div ref={scrollRef} className="scrollbar-none flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2" tabIndex={0} aria-label={`Foto di ${title}`}>
          {photos.map(photo => (
            <figure key={photo.src} className="lift snap-start shrink-0 w-[82%] sm:w-[420px] rounded-[20px] overflow-hidden bg-vci-chip">
              <img src={photo.src} alt={photo.alt} className="lift-img h-[300px] md:h-[380px] w-full object-cover" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
};

export const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = PROJECTS.find(p => p.id === projectId);

  if (!project) {
    return <Navigate to="/progetti" replace />;
  }

  const textItems = project.content?.filter(item => item.type === 'text').map(item => item.value) ?? [];
  const steps = textItems.filter(value => parseStep(value));
  const plainTexts = textItems.filter(value => !parseStep(value));
  const images = project.content?.filter(item => item.type === 'image') ?? [];
  const nextProject = PROJECTS.find(p => p.status === 'future' && p.id !== project.id);

  return (
    <>
      <Container className="pt-8 md:pt-10">
        <Link to="/progetti" className="inline-flex items-center gap-2 text-[15px] font-medium text-vci-muted hover:text-vci-ink">
          <ArrowLeft size={18} aria-hidden="true" /> Tutti i progetti
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-6 mt-6">
          <div className="rise flex-[1_1_560px] min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              {project.route && <RouteBadge route={project.route} />}
              <span className="text-sm font-semibold text-vci-subtle uppercase tracking-[0.06em]">
                {getProjectKind(project)} · {getProjectYear(project)}
              </span>
            </div>
            <h1 className="font-display font-bold text-[clamp(40px,6vw,76px)] leading-[0.98] mt-4">{project.title}</h1>
          </div>
          <p className="rise flex-[1_1_340px] max-w-[460px] text-lg leading-relaxed text-vci-muted" style={{ animationDelay: '.15s' }}>
            {project.description}
          </p>
        </div>
        {project.imageUrl && (
          <div className="rise mt-10 rounded-[32px] overflow-hidden" style={{ animationDelay: '.25s' }}>
            <img src={project.imageUrl} alt="" className="zoom-in w-full h-[clamp(260px,42vw,540px)] object-cover" loading="eager" decoding="async" fetchPriority="high" />
          </div>
        )}
      </Container>

      <Container className="py-16 md:py-20 flex flex-wrap gap-14 items-start">
        <div className="flex-[999_1_600px] min-w-0">
          <h2 className="font-display font-bold text-4xl mb-5">Di cosa si tratta</h2>
          <p className="text-lg md:text-xl leading-relaxed text-vci-ink/90 whitespace-pre-line">
            {project.fullDescription || project.description}
          </p>
          {plainTexts.map(text => (
            <p key={text} className="mt-6 text-lg leading-relaxed text-vci-muted whitespace-pre-line">{text}</p>
          ))}

          {steps.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display font-bold text-4xl mb-8">{getProjectKind(project) === 'Cammino' ? 'Tappa per tappa' : 'Il racconto'}</h2>
              <Timeline items={steps} />
            </div>
          )}

          {images.map(item => (
            <img key={item.value} src={item.value} alt="" className="reveal mt-10 rounded-[24px] w-full max-h-[600px] object-cover" loading="lazy" decoding="async" />
          ))}
        </div>

        <aside className="flex-[1_1_320px] min-w-0 flex flex-col gap-4 lg:sticky lg:top-24">
          {project.status === 'future' ? (
            <div className="reveal bg-vci-ink text-white rounded-[24px] p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-vci-amber">Partecipa</p>
              <p className="font-display text-2xl font-bold mt-2">Vuoi unirti a noi?</p>
              <p className="mt-2 text-[#C9CFCB] leading-relaxed">Iscriviti per ricevere tutte le informazioni pratiche su ritrovo, materiale e programma.</p>
              {project.googleFormUrl ? (
                <a href={project.googleFormUrl} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-5 w-full`}>
                  Iscriviti <ExternalLink size={18} aria-hidden="true" />
                </a>
              ) : (
                <span className="mt-5 w-full inline-flex justify-center rounded-full border border-white/25 px-6 py-3 font-semibold text-white/80">
                  Iscrizioni presto disponibili
                </span>
              )}
              <a href="mailto:venetocomunitaitinerante@oltrevia.it" className="mt-3 block text-center text-sm font-semibold text-white/80 hover:text-white">
                Hai domande? Scrivici
              </a>
            </div>
          ) : nextProject ? (
            <Link to={`/progetti/${nextProject.id}`} className="lift reveal block bg-vci-blue text-white rounded-[24px] p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-vci-blueTint">Prossimo appuntamento</p>
              <p className="font-display text-2xl font-bold mt-2">{nextProject.title}</p>
              <p className="mt-2 text-[#DCEBF5] leading-relaxed">{nextProject.description}</p>
              <span className={`${btn.primary} mt-5`}>Scopri di più <ArrowRight size={18} aria-hidden="true" /></span>
            </Link>
          ) : null}

          {project.partners && project.partners.length > 0 && (
            <div className="reveal bg-white border border-vci-line rounded-[24px] p-7">
              <p className="font-semibold mb-3">Partner del progetto</p>
              <div className="flex flex-wrap gap-2 text-sm">
                {project.partners.map(partner => (
                  <span key={partner} className="px-3 py-1.5 rounded-full bg-vci-chip">{partner}</span>
                ))}
              </div>
            </div>
          )}

          <Link to="/associazioni" className="reveal bg-white border border-vci-line rounded-[24px] p-7 group">
            <p className="font-semibold">La rete associativa</p>
            <p className="mt-1.5 text-vci-muted leading-relaxed">Scopri sulla mappa tutte le realtà incontrate nei nostri cammini.</p>
            <span className="mt-3 inline-flex items-center gap-2 font-semibold text-vci-blue">
              Apri la mappa <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </aside>
      </Container>

      {project.gallery && project.gallery.length > 0 && <PhotoCarousel title={project.title} photos={project.gallery} />}
    </>
  );
};
