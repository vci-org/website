import React from 'react';
import { Mail, Plus } from 'lucide-react';
import { PageHeader, Section } from '../components/Shared';
import { btn } from '../utils';
import { FAQ_ITEMS } from '../constants';

export const Info: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <>
      <PageHeader
        eyebrow="Info pratiche"
        title="Tutto quello che devi sapere."
        subtitle="Le domande che ci fate più spesso. Se non trovi la risposta, scrivici."
      />
      <Section className="!pt-10">
        <div className="max-w-3xl flex flex-col gap-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="reveal bg-white border border-vci-line rounded-[22px] overflow-hidden">
                <h2>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left font-display text-lg md:text-xl font-bold hover:bg-vci-paper"
                  >
                    {item.question}
                    <span className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-[transform,background-color] duration-300 ${isOpen ? 'rotate-45 bg-vci-amber' : 'bg-vci-chip'}`}>
                      <Plus size={18} aria-hidden="true" />
                    </span>
                  </button>
                </h2>
                <div
                  id={`faq-a-${index}`}
                  role="region"
                  aria-labelledby={`faq-q-${index}`}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ${isOpen ? 'grid-rows-[1fr] visible' : 'grid-rows-[0fr] invisible'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-6 pb-6 text-vci-muted leading-relaxed text-[17px]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="reveal mt-12 max-w-3xl flex flex-wrap items-center justify-between gap-4 bg-vci-amberSoft rounded-[24px] p-7">
          <p className="font-display text-xl font-bold">Hai ancora dubbi?</p>
          <a href="mailto:venetocomunitaitinerante@oltrevia.it" className={btn.dark}>
            <Mail size={18} aria-hidden="true" /> Scrivici
          </a>
        </div>
      </Section>
    </>
  );
};
