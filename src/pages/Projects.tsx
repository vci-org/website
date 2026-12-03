import React from 'react';
import { SiInstagram } from '@icons-pack/react-simple-icons';
import { PageHeader, ProjectCard, Section, SectionTitle } from '../components/Shared';
import { btn, getProjectYear } from '../utils';
import { PROJECTS } from '../data/projects';

export const Projects: React.FC = () => {
  const futureProjects = PROJECTS.filter(p => p.status === 'future');
  const pastProjects = PROJECTS.filter(p => p.status === 'past').sort((a, b) =>
    getProjectYear(b).localeCompare(getProjectYear(a)),
  );

  return (
    <>
      <PageHeader
        eyebrow="Progetti"
        title="Cammini, Ecocamp e tutto quello che sta in mezzo."
        subtitle="Le nostre iniziative: i cammini estivi e invernali attraverso il Veneto e gli Ecocamp di lavoro e confronto."
      />

      {futureProjects.length > 0 && (
        <Section className="!pt-10">
          <SectionTitle eyebrow="In programma" title="I prossimi appuntamenti" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {futureProjects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </Section>
      )}

      <Section tone="white">
        <SectionTitle eyebrow="Archivio" title="Dove siamo già passati" intro={`${pastProjects.length} esperienze concluse, dalla più recente.`} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pastProjects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </Section>

      <Section>
        <div className="reveal flex flex-wrap items-center justify-between gap-6 bg-vci-blueSoft rounded-[32px] p-8 md:p-12">
          <div className="max-w-xl">
            <h2 className="font-display font-bold text-[clamp(26px,3.5vw,40px)] leading-tight">Resta sempre aggiornato</h2>
            <p className="mt-3 text-vci-muted text-lg">Su Instagram trovi i dietro le quinte e gli aggiornamenti in tempo reale dai nostri cammini.</p>
          </div>
          <a href="https://www.instagram.com/venetocomunitaitinerante/" target="_blank" rel="noopener noreferrer" className={btn.dark}>
            <SiInstagram size={18} aria-hidden="true" /> @venetocomunitaitinerante
          </a>
        </div>
      </Section>
    </>
  );
};
