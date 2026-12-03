import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Route } from 'lucide-react';
import type { Project } from '../types';
import { getProjectKind, getProjectYear } from '../utils';

// --- Layout helpers ---
export const Container: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`max-w-site mx-auto px-5 md:px-8 ${className}`}>{children}</div>
);

export const Section: React.FC<{
  className?: string;
  children: React.ReactNode;
  id?: string;
  tone?: 'paper' | 'white';
}> = ({ className = '', children, id, tone = 'paper' }) => (
  <section
    id={id}
    className={`py-16 md:py-24 ${tone === 'white' ? 'bg-white border-y border-vci-line' : ''} ${className}`}
  >
    <Container>{children}</Container>
  </section>
);

export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`text-[13px] font-semibold tracking-[0.08em] uppercase text-vci-amberText ${className}`}>{children}</p>
);

export const SectionTitle: React.FC<{ eyebrow?: string; title: string; intro?: string; className?: string }> = ({
  eyebrow,
  title,
  intro,
  className = '',
}) => (
  <div className={`reveal flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-10 ${className}`}>
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
      <h2 className="font-display font-bold text-[clamp(30px,4vw,48px)] leading-[1.05]">{title}</h2>
    </div>
    {intro && <p className="text-vci-muted text-lg leading-relaxed max-w-md">{intro}</p>}
  </div>
);

// --- Page header ---
export const PageHeader: React.FC<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}> = ({ eyebrow, title, subtitle, image, imageAlt = '', children }) => (
  <header className="pt-10 md:pt-16 pb-4">
    <Container>
      <div className="flex flex-wrap items-end justify-between gap-6 md:gap-10">
        <div className="rise flex-[1_1_560px] min-w-0">
          {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
          <h1 className="font-display font-bold text-[clamp(40px,6vw,76px)] leading-[0.98]">{title}</h1>
        </div>
        {(subtitle || children) && (
          <div className="rise flex-[1_1_340px] max-w-[480px]" style={{ animationDelay: '.15s' }}>
            {subtitle && <p className="text-lg leading-relaxed text-vci-muted">{subtitle}</p>}
            {children}
          </div>
        )}
      </div>
      {image && (
        <div className="rise mt-8 md:mt-10 rounded-[32px] overflow-hidden" style={{ animationDelay: '.25s' }}>
          <img
            src={image}
            alt={imageAlt}
            className="zoom-in w-full h-[clamp(240px,40vw,520px)] object-cover"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      )}
    </Container>
  </header>
);

// --- Status badge ---
export const StatusBadge: React.FC<{ status: Project['status']; className?: string }> = ({ status, className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-[0.06em] ${
      status === 'future' ? 'bg-vci-amber text-vci-ink' : 'bg-vci-chip text-vci-muted'
    } ${className}`}
  >
    {status === 'future' && <span className="ping w-2 h-2 rounded-full bg-vci-ink" aria-hidden="true" />}
    {status === 'future' ? 'In programma' : 'Concluso'}
  </span>
);

// --- Route badge: highlights the named walking route a project follows ---
export const RouteBadge: React.FC<{ route: string; className?: string }> = ({ route, className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vci-blue text-white text-xs font-bold ${className}`}>
    <Route size={14} aria-hidden="true" /> Sul {route}
  </span>
);

// --- Project Card ---
export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <Link
    to={`/progetti/${project.id}`}
    className="lift reveal group flex flex-col h-full bg-white rounded-[24px] overflow-hidden border border-vci-line text-vci-ink"
  >
    <div className="relative h-56 overflow-hidden bg-vci-chip">
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt=""
          className="lift-img w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
        <StatusBadge status={project.status} />
        {project.route && <RouteBadge route={project.route} />}
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-vci-subtle">
        {getProjectKind(project)} · {getProjectYear(project)}
      </p>
      <h3 className="font-display font-bold text-2xl mt-2 leading-tight">{project.title}</h3>
      <p className="text-vci-muted mt-2 leading-relaxed line-clamp-3 flex-grow">{project.description}</p>
      <span className="mt-5 inline-flex items-center gap-2 font-semibold text-vci-blue">
        Scopri di più <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  </Link>
);
