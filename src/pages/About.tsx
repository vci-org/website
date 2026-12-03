import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, HeartHandshake, Target } from 'lucide-react';
import { PageHeader, Section, SectionTitle } from '../components/Shared';
import { btn } from '../utils';
import campi from '../assets/photos/main/campi.jpg';

const PILLARS = [
  {
    icon: Target,
    title: 'Missione',
    text: "Creare connessioni autentiche tra le persone e il territorio veneto attraverso l'esperienza condivisa del cammino.",
    tone: 'bg-vci-amberSoft text-vci-amberText',
  },
  {
    icon: Eye,
    title: 'Visione',
    text: 'Un Veneto dove la lentezza è un valore e dove le comunità locali collaborano attivamente per il bene comune.',
    tone: 'bg-vci-blueSoft text-vci-blue',
  },
  {
    icon: HeartHandshake,
    title: 'Valori',
    text: 'Accoglienza, sostenibilità, ascolto, partecipazione attiva e rispetto per la natura.',
    tone: 'bg-vci-chip text-vci-ink',
  },
];

export const About: React.FC = () => (
  <>
    <PageHeader
      eyebrow="Chi siamo"
      title="Un cammino nato da giovani, per i giovani."
      subtitle="Origini, evoluzione e le persone che muovono Veneto Comunità Itinerante."
      image={campi}
      imageAlt="Campi e colline del Veneto lungo il percorso del cammino"
    />

    <Section>
      <div className="flex flex-wrap gap-10 md:gap-16">
        <div className="reveal flex-[1_1_280px] max-w-sm">
          <h2 className="font-display font-bold text-[clamp(30px,4vw,48px)] leading-[1.05]">La nostra storia</h2>
          <p className="mt-4 text-vci-muted">Dal 2020, dentro la Scuola di Politiche di Oltrevia.</p>
        </div>
        <div className="reveal flex-[2_1_480px] space-y-6 text-lg leading-relaxed text-vci-ink/90">
          <p>
            <strong>Veneto Comunità Itinerante</strong> non è solo un progetto, ma un'azione concreta sul territorio nata nel 2020
            all'interno della Scuola di Politiche di Oltrevia. Pensata da giovani per i giovani, la nostra iniziativa nasce per
            coinvolgere nuove generazioni in un'esperienza attiva e condivisa, con l'obiettivo di amplificare l'impegno collettivo
            verso la tutela dell'ambiente e la giustizia sociale.
          </p>
          <p>
            Attraverso il cammino esploriamo l'identità interconnessa del Veneto in tutta la sua diversità: dalle vallate di
            Bassano del Grappa alle vette del Bellunese, dalle colline del Trevigiano alla Laguna di Venezia. Attraversiamo i
            panorami degli Euganei e dei Berici, la pianura del Veronese, le sponde del Garda e le Piccole Dolomiti, unendo
            paesaggi differenti in un unico racconto corale.
          </p>
          <blockquote className="font-display text-2xl md:text-3xl font-bold leading-snug border-l-4 border-vci-amber pl-6 my-10">
            Camminare ci restituisce un ritmo lento, l'unico che permette di osservare con occhi diversi un territorio in continuo
            mutamento.
          </blockquote>
          <p>
            Il Veneto è spesso segnato dalla cementificazione ma è ancora ricco di scorci suggestivi e bellezze nascoste. Ogni
            giornata è scandita dall'alternarsi di passi e incontri: lungo il percorso conosciamo associazioni, gruppi e realtà
            locali che credono nella sostenibilità e nella tutela del paesaggio. Sono questi momenti di dialogo e scambio a dare il
            vero senso al nostro progetto.
          </p>
          <p>
            VCI è un'esperienza collettiva: un viaggio che connette luoghi e persone, un incubatore di idee e un facilitatore di
            relazioni. Passo dopo passo cerchiamo di immaginare nuove forme di abitare e prendersi cura del presente, lontano dalla
            frenesia produttiva e sempre più vicino ai ritmi della natura.
          </p>
        </div>
      </div>
    </Section>

    <Section tone="white">
      <SectionTitle eyebrow="Cosa ci muove" title="Missione, visione, valori." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PILLARS.map(({ icon: Icon, title, text, tone }) => (
          <div key={title} className="reveal lift bg-vci-paper border border-vci-line rounded-[24px] p-7">
            <span className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tone}`}>
              <Icon size={24} aria-hidden="true" />
            </span>
            <h3 className="font-display font-bold text-2xl mt-5">{title}</h3>
            <p className="mt-2 text-vci-muted leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section>
      <div className="reveal flex flex-wrap items-center justify-between gap-6 bg-vci-ink text-white rounded-[32px] p-8 md:p-12">
        <p className="font-display font-bold text-[clamp(26px,3.5vw,40px)] leading-tight max-w-xl">
          Vuoi camminare con noi il prossimo anno?
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/partecipa" className={btn.primary}>Partecipa <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link to="/progetti" className={btn.ghostLight}>Vedi i progetti</Link>
        </div>
      </div>
    </Section>
  </>
);
