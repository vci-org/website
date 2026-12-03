import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Eyebrow, RouteBadge, SectionTitle, StatusBadge } from '../components/Shared';
import { btn, getProjectKind, getProjectYear } from '../utils';
import { PROJECTS } from '../data/projects';
import { ASSOCIATIONS } from '../data/associations';
import homeHeroImage from '../assets/photos/main/mura.jpg';
import camminiImage from '../assets/photos/cammino2026/settembre-1.jpg';
import ecocampImage from '../assets/photos/ecocamp2025/IMG_8994.jpg';

const PROVINCES = ['VI', 'TV', 'VE', 'BL', 'PD', 'VR', 'RO'];
// VCI nasce nel 2020, durante la pandemia; il primo cammino documentato è del 2022.
const FOUNDING_YEAR = 2020;

const PLACES = [
  'Bassano del Grappa', 'Valbrenta', 'Feltre', 'Belluno', 'Colli Euganei', 'Alta Via dei Berici',
  'Laguna di Venezia', 'Delta del Po', 'Altopiano di Asiago', 'Trieste',
];

const byYearDesc = (a: (typeof PROJECTS)[number], b: (typeof PROJECTS)[number]) =>
  Number(getProjectYear(b)) - Number(getProjectYear(a));

export const Home: React.FC = () => {
  const nextProject = PROJECTS.find(p => p.status === 'future');
  const pastProjects = PROJECTS.filter(p => p.status === 'past').sort(byYearDesc);
  const camminiCount = pastProjects.filter(p => getProjectKind(p) === 'Cammino').length;
  const ecocampCount = pastProjects.filter(p => getProjectKind(p) === 'Ecocamp').length;
  const firstYear = Math.min(...pastProjects.map(p => Number(getProjectYear(p))));

  const stats = [
    { value: camminiCount, label: `cammini, dal ${firstYear} a oggi` },
    { value: ecocampCount, label: 'Ecocamp tra Asiago e Trieste' },
    { value: PROVINCES.length, label: 'province attraversate' },
    { value: ASSOCIATIONS.length, label: 'realtà incontrate lungo la strada' },
  ];

  return (
    <>
      {/* --- HERO --- */}
      <Container className="pt-10 md:pt-16 pb-12 flex flex-wrap items-center gap-12">
        <div className="flex-[1_1_480px] min-w-0">
          <Eyebrow className="rise inline-flex items-center gap-2 mb-6">
            <span className="ping w-2 h-2 rounded-full bg-vci-amber" aria-hidden="true" />
            In cammino nel Veneto dal {FOUNDING_YEAR}
          </Eyebrow>
          <h1 className="rise font-display font-bold text-[clamp(44px,6vw,76px)] leading-none" style={{ animationDelay: '.1s' }}>
            Camminiamo per conoscere, <span className="text-vci-amberText">incontrare</span> e unire persone e territori.
          </h1>
          <p className="rise mt-7 text-lg md:text-[19px] leading-relaxed text-vci-muted max-w-[540px]" style={{ animationDelay: '.2s' }}>
            Un'associazione che riscopre il Veneto a passo lento, tessendo relazioni, valorizzando la bellezza locale e creando una rete tra le realtà del territorio.
          </p>
          <div className="rise flex flex-wrap gap-3 mt-9" style={{ animationDelay: '.3s' }}>
            <Link to={nextProject ? `/progetti/${nextProject.id}` : '/progetti'} className={btn.primary}>
              {nextProject ? 'Prossimo appuntamento' : 'I nostri progetti'} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/chi-siamo" className={btn.secondary}>Chi siamo</Link>
          </div>
        </div>

        <div className="flex-[1_1_440px] min-w-0 relative">
          <div className="rise rounded-[32px] overflow-hidden" style={{ animationDelay: '.15s' }}>
            <img
              src={homeHeroImage}
              alt="Gruppo in cammino lungo le mura"
              className="zoom-in w-full h-[clamp(360px,48vw,560px)] object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <Link
            to="/associazioni"
            className="float-b absolute top-6 -right-3 hidden sm:inline-flex items-center gap-2 bg-vci-blue text-white rounded-full px-4 py-3 text-sm font-semibold shadow-[0_12px_32px_rgba(11,79,122,0.3)]"
          >
            <MapPin size={16} aria-hidden="true" /> {ASSOCIATIONS.length} realtà nella nostra rete
          </Link>
          {nextProject && (
            <Link
              to={`/progetti/${nextProject.id}`}
              className="float-a absolute left-4 right-4 bottom-4 sm:left-5 sm:bottom-5 sm:right-auto sm:max-w-[380px] bg-white/95 backdrop-blur rounded-[20px] p-4 sm:p-5 flex gap-4 items-center shadow-[0_12px_40px_rgba(26,36,32,0.18)] text-vci-ink"
            >
              <span className="shrink-0 w-14 h-14 rounded-2xl bg-vci-amberSoft text-vci-amberText flex flex-col items-center justify-center leading-none">
                <span className="text-[11px] font-semibold uppercase">{getProjectKind(nextProject)}</span>
                <span className="font-display text-xl font-bold">{getProjectYear(nextProject)}</span>
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-vci-subtle">Prossimo appuntamento</span>
                <span className="block font-display text-lg font-bold mt-0.5">{nextProject.title}</span>
                <span className="block text-sm text-vci-muted line-clamp-2">{nextProject.description}</span>
              </span>
            </Link>
          )}
        </div>
      </Container>

      {/* --- STATS --- */}
      <Container className="pb-16 md:pb-20">
        <dl className="reveal grid grid-cols-2 md:grid-cols-4 gap-px bg-vci-line border border-vci-line rounded-[24px] overflow-hidden">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white p-5 md:p-7 flex flex-col-reverse">
              <dt className="mt-1 text-vci-muted text-sm md:text-[15px]">{stat.label}</dt>
              <dd className="font-display font-bold text-4xl md:text-[44px]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* --- MARQUEE --- */}
      <section aria-label="Alcuni luoghi dei nostri cammini" className="overflow-hidden bg-white border-y border-vci-line py-5 md:py-6">
        <div className="marquee" aria-hidden="true">
          {[...PLACES, ...PLACES].map((place, i) => (
            <span
              key={`${place}-${i}`}
              className={`font-display font-bold text-3xl md:text-[40px] whitespace-nowrap inline-flex items-center gap-7 pr-7 ${i % 2 ? 'text-vci-blue' : 'text-vci-ink'}`}
            >
              {place}
              <span className="w-3 h-3 rounded-full bg-vci-amber" />
            </span>
          ))}
        </div>
        <p className="sr-only">{PLACES.join(', ')}</p>
      </section>

      {/* --- WHAT WE DO (BENTO) --- */}
      <Container className="py-20 md:py-24">
        <SectionTitle
          title="Molto più di un gruppo di trekking."
          intro="Tre modi di stare nel territorio: attraversarlo, prendersene cura, metterlo in rete."
        />
        <div className="flex flex-wrap gap-5">
          <Link to="/progetti" className="lift reveal flex-[2_1_560px] min-h-[340px] md:min-h-[420px] relative rounded-[28px] overflow-hidden text-white flex items-end">
            <img src={camminiImage} alt="" className="lift-img absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" />
            <span className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/70" aria-hidden="true" />
            <span className="relative p-7 md:p-8 block">
              <span className="text-[13px] font-semibold tracking-[0.08em] uppercase opacity-90">01 · Cammini</span>
              <span className="block font-display text-3xl md:text-[34px] font-bold mt-2">Il Veneto a passo lento</span>
              <span className="block mt-2 max-w-[460px] leading-relaxed opacity-95">Ogni estate una settimana a piedi tra sentieri dimenticati e paesaggi nascosti.</span>
            </span>
          </Link>
          <Link to="/progetti" className="lift reveal flex-[1_1_300px] min-h-[340px] md:min-h-[420px] relative rounded-[28px] overflow-hidden text-white flex items-end">
            <img src={ecocampImage} alt="" className="lift-img absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" />
            <span className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-black/75" aria-hidden="true" />
            <span className="relative p-7 block">
              <span className="text-[13px] font-semibold tracking-[0.08em] uppercase opacity-90">02 · Ecocamp</span>
              <span className="block font-display text-[28px] font-bold mt-2">Fermarsi per prendersi cura</span>
            </span>
          </Link>
          <Link to="/associazioni" className="lift reveal flex-[1_1_300px] min-h-[260px] bg-vci-blue text-white rounded-[28px] p-8 flex flex-col justify-between gap-8">
            <span>
              <span className="text-[13px] font-semibold tracking-[0.08em] uppercase text-vci-blueTint">03 · Rete associativa</span>
              <span className="block font-display text-[28px] font-bold mt-2">Non camminiamo soli</span>
              <span className="block mt-2 leading-relaxed text-[#DCEBF5]">Colleghiamo associazioni locali per un impatto sociale concreto.</span>
            </span>
            <span className="flex flex-wrap gap-1.5">
              {PROVINCES.map(code => (
                <span key={code} className="px-3 py-1.5 rounded-full bg-white/15 text-[13px] font-semibold">{code}</span>
              ))}
            </span>
          </Link>
          <Link to="/diario" className="lift reveal flex-[1_1_300px] min-h-[260px] bg-vci-amberSoft text-vci-ink rounded-[28px] p-8 flex flex-col justify-between gap-8">
            <span>
              <span className="text-[13px] font-semibold tracking-[0.08em] uppercase text-vci-amberText">04 · Diario itinerante</span>
              <span className="block font-display text-[28px] font-bold mt-2">Le storie lungo la strada</span>
              <span className="block mt-2 leading-relaxed text-vci-muted">Tutte le tappe di ogni edizione, dal {firstYear} a oggi.</span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">Leggi il diario <ArrowRight size={18} aria-hidden="true" /></span>
          </Link>
          <div className="reveal flex-[1_1_300px] min-h-[260px] bg-white border border-vci-line rounded-[28px] p-8 flex flex-col justify-between gap-6">
            <p className="font-display text-2xl leading-snug font-medium">
              “Il territorio non è solo un luogo fisico, ma un tessuto di storie e relazioni.”
            </p>
            <Link to="/chi-siamo" className="inline-flex items-center gap-2 font-semibold text-vci-blue">
              La nostra storia <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>

      {/* --- PROJECTS --- */}
      <section className="bg-white border-y border-vci-line py-20 md:py-24">
        <Container className="flex flex-wrap gap-14">
          <div className="flex-[1_1_340px] min-w-0">
            <Eyebrow className="mb-3">Progetti</Eyebrow>
            <h2 className="font-display font-bold text-[clamp(32px,4vw,48px)] leading-[1.05]">Allaccia le scarpe, si parte.</h2>
            <p className="mt-5 mb-8 text-vci-muted text-lg leading-relaxed">
              Il prossimo appuntamento e tutte le edizioni passate, dalla prima nel {firstYear}.
            </p>
            {nextProject ? (
              <Link to={`/progetti/${nextProject.id}`} className="lift reveal block rounded-[24px] overflow-hidden border border-vci-line bg-vci-paper text-vci-ink">
                {nextProject.imageUrl && (
                  <div className="h-56 overflow-hidden">
                    <img src={nextProject.imageUrl} alt="" className="lift-img w-full h-full object-cover" loading="lazy" decoding="async" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge status="future" />
                    {nextProject.route && <RouteBadge route={nextProject.route} />}
                  </div>
                  <h3 className="font-display text-[26px] font-bold mt-3">{nextProject.title}</h3>
                  <p className="text-vci-muted mt-1.5 leading-relaxed">{nextProject.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-vci-blue">
                    Scopri di più <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ) : (
              <Link to="/progetti" className={btn.dark}>Tutti i progetti</Link>
            )}
          </div>
          <div className="flex-[999_1_520px] min-w-0">
            <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-vci-subtle mb-2">Archivio</p>
            <ul>
              {pastProjects.map(project => (
                <li key={project.id} className="reveal border-b border-vci-line">
                  <Link
                    to={`/progetti/${project.id}`}
                    className="group flex items-center gap-5 py-5 text-vci-ink transition-[padding] duration-300 hover:pl-3"
                  >
                    <span className="font-display text-[22px] font-bold text-vci-amberText w-16 shrink-0">{getProjectYear(project)}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-display text-xl font-bold">{project.title}</span>
                      <span className="block text-vci-muted text-[15px] mt-0.5 leading-snug line-clamp-2">{project.description}</span>
                    </span>
                    <span className="hidden sm:inline shrink-0 px-3 py-1 rounded-full bg-vci-chip text-vci-muted text-xs font-semibold">
                      {getProjectKind(project)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* --- CTA --- */}
      <Container className="py-20 md:py-24">
        <div className="reveal bg-vci-ink text-white rounded-[36px] p-[clamp(32px,6vw,80px)] flex flex-wrap gap-8 items-center justify-between">
          <div className="flex-[1_1_420px] min-w-0">
            <h2 className="font-display font-bold text-[clamp(34px,4.5vw,56px)] leading-[1.02]">Pronto a fare il primo passo?</h2>
            <p className="mt-4 text-[#C9CFCB] text-lg leading-relaxed max-w-[520px]">
              Che tu voglia camminare, aiutare nell'organizzazione o proporre un'idea, c'è spazio per te in VCI.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/partecipa" className={btn.primary}>Unisciti alla comunità</Link>
            <Link to="/info" className={btn.ghostLight}>Domande frequenti</Link>
          </div>
        </div>
      </Container>
    </>
  );
};
