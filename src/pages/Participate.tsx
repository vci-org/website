import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Footprints, HeartHandshake, Mail, Users } from 'lucide-react';
import { SiInstagram } from '@icons-pack/react-simple-icons';
import { PageHeader, RouteBadge, Section, SectionTitle, StatusBadge } from '../components/Shared';
import { btn, getProjectKind, getProjectYear } from '../utils';
import { PROJECTS } from '../data/projects';

const WAYS = [
  {
    icon: Footprints,
    title: 'Cammina con noi',
    text: 'Unisciti a un cammino o a un Ecocamp, anche solo per alcune tappe.',
  },
  {
    icon: Users,
    title: 'Fai conoscere la tua realtà',
    text: "Se la tua associazione è lungo il percorso, scrivici: ci piace fermarci, ascoltare e raccontare.",
  },
  {
    icon: HeartHandshake,
    title: 'Dai una mano',
    text: "Logistica, foto, racconti, accoglienza: c'è spazio per chi vuole contribuire all'organizzazione.",
  },
];

export const Participate: React.FC = () => {
  const upcoming = PROJECTS.filter(project => project.status === 'future');

  return (
    <>
      <PageHeader
        eyebrow="Partecipa"
        title="Il cammino si fa insieme."
        subtitle="Scegli come vuoi esserci: camminando, ospitandoci o aiutandoci a organizzare."
      />

      <Section className="!pt-10">
        {upcoming.map(project => (
          <article key={project.id} className="reveal mb-12 overflow-hidden rounded-[32px] bg-white border border-vci-line flex flex-wrap">
            {project.imageUrl && (
              <div className="relative flex-[1_1_360px] min-h-[260px] overflow-hidden">
                <img src={project.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" loading="eager" decoding="async" />
              </div>
            )}
            <div className="flex-[1_1_420px] p-7 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={project.status} />
                {project.route && <RouteBadge route={project.route} />}
                <span className="text-sm font-semibold text-vci-subtle uppercase tracking-[0.06em]">
                  {getProjectKind(project)} · {getProjectYear(project)}
                </span>
              </div>
              <h2 className="font-display font-bold text-[clamp(30px,4vw,44px)] leading-[1.05] mt-4">{project.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-vci-muted">{project.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {project.googleFormUrl ? (
                  <a href={project.googleFormUrl} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                    Iscriviti <ExternalLink size={18} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-vci-amberSoft px-5 py-3 font-semibold text-vci-amberText">
                    Iscrizioni presto disponibili
                  </span>
                )}
                <Link to={`/progetti/${project.id}`} className={btn.secondary}>
                  Leggi il programma <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}

        <SectionTitle eyebrow="Come partecipare" title="Tre modi per esserci." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WAYS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="reveal lift bg-white border border-vci-line rounded-[24px] p-7">
              <span className="w-12 h-12 rounded-2xl bg-vci-amberSoft text-vci-amberText flex items-center justify-center">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="font-display font-bold text-2xl mt-5">{title}</h3>
              <p className="mt-2 text-vci-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="reveal max-w-3xl">
          <h2 className="font-display font-bold text-[clamp(30px,4vw,48px)] leading-[1.05]">Contattaci</h2>
          <p className="mt-4 text-lg text-vci-muted leading-relaxed">
            Scrivici un'email oppure mandaci un messaggio su Instagram. Ti risponderemo il prima possibile.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="mailto:venetocomunitaitinerante@oltrevia.it" className={btn.primary}>
              <Mail size={18} aria-hidden="true" /> Invia un'email
            </a>
            <a href="https://www.instagram.com/venetocomunitaitinerante/" target="_blank" rel="noopener noreferrer" className={btn.secondary}>
              <SiInstagram size={18} aria-hidden="true" /> Scrivici su Instagram
            </a>
          </div>
        </div>
      </Section>
    </>
  );
};
