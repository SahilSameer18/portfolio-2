import { MotionController } from '@/components/MotionController';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { SelectedWork } from '@/components/SelectedWork';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { portfolioData } from '@/data/portfolioData';
import { Contact } from '@/components/Contact';

// Server component: the whole page is pre-rendered HTML. Navigation, diagram, motion and copy use small client islands.
export default function Home() {
  return (
    <>
      <MotionController />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-paper mix-blend-difference [transform:scaleX(0)]"
        data-motion="progress"
        aria-hidden="true"
      />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <div className="hero-resume-access signature" data-theme="light"><span>Software engineer · Backend-focused</span><a className="editorial-link" href={portfolioData.personal.resumePdf} target="_blank" rel="noopener noreferrer">Read my résumé ↗<span className="sr-only"> (opens in new tab)</span></a></div>
        <SelectedWork />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  );
}
