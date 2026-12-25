import { useCallback } from 'react';
import type { LeadContext } from '../config';
import { useLead } from '../lead/LeadProvider';
import { Hero } from '../components/Hero';
import { LogoMarquee } from '../components/LogoMarquee';
import { EngineSection } from '../components/EngineSection';
import { WorkSection } from '../components/WorkSection';
import { StatsBand } from '../components/StatsBand';
import { ServicesSection } from '../components/ServicesSection';
import { Testimonials } from '../components/Testimonials';
import { PricingSection } from '../components/PricingSection';
import { FaqSection } from '../components/FaqSection';
import { CtaSection } from '../components/CtaSection';

export function HomePage({ ready }: { ready: boolean }) {
  const { openLead } = useLead();
  const book = useCallback((context: LeadContext) => openLead(context), [openLead]);
  const bookHero = useCallback(() => openLead({ source: 'hero' }), [openLead]);
  const bookEngine = useCallback(() => openLead({ source: 'engine' }), [openLead]);
  const bookCta = useCallback(() => openLead({ source: 'cta' }), [openLead]);

  return (
    <>
      <Hero ready={ready} onBook={bookHero} />
      <LogoMarquee />
      <EngineSection onBook={bookEngine} />
      <WorkSection onBook={book} />
      <StatsBand />
      <ServicesSection onBook={book} />
      <Testimonials />
      <PricingSection onBook={book} />
      <FaqSection onBook={book} />
      <CtaSection onBook={bookCta} />
    </>
  );
}
