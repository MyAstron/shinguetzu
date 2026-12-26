import { useCallback, useEffect, useState } from 'react';
import { RAIL_ITEMS } from './data/shinguetzu.js';
import QrActionButton from './components/QrActionButton.jsx';
import EditorialScrollRail from './components/EditorialScrollRail.jsx';
import PortraitStage from './components/PortraitStage.jsx';
import ProfileSection from './components/ProfileSection.jsx';
import DimensionsSection from './components/DimensionsSection.jsx';
import RoutinesPlate from './components/RoutinesPlate.jsx';
import RoutinesSection from './components/RoutinesSection.jsx';
import MedicalPlate from './components/MedicalPlate.jsx';
import MedicalSection from './components/MedicalSection.jsx';
import CommandsPlate from './components/CommandsPlate.jsx';
import CommandsSection from './components/CommandsSection.jsx';
import LocationPlate from './components/LocationPlate.jsx';
import LocationSection from './components/LocationSection.jsx';
import EditorialFooter from './components/EditorialFooter.jsx';
import QrPassportModal from './components/QrPassportModal.jsx';
import Preloader from './components/Preloader.jsx';

function animateScrollTo(targetY, duration = 1200) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  const startTime = performance.now();
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo({ top: startY + distance * easeInOutCubic(progress), behavior: 'auto' });
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

export default function App() {
  const [stance, setStance] = useState('4');
  const [activeSection, setActiveSection] = useState('section-profile');
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  const handleNavigate = useCallback((targetId) => {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(targetId);
    if (targetId === 'section-profile') setStance('4');
    if (targetId === 'section-dimensions') setStance('2');
  }, []);

  // Prevent browser's instant native jump on deep-linked URLs; start from top
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasTarget = params.get('sec') || window.location.hash;
    if (!hasTarget) return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // After preloader fades out, smoothly animate from top to target section so observers fire
  useEffect(() => {
    if (!isPreloaderDone) return;

    const params = new URLSearchParams(window.location.search);
    const querySec = params.get('sec');
    const hashSec = window.location.hash ? window.location.hash.slice(1) : '';
    const targetId = querySec || hashSec;
    if (!targetId) return;

    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    const timer = window.setTimeout(() => {
      const targetRect = targetEl.getBoundingClientRect();
      const targetY = Math.max(0, window.scrollY + targetRect.top - 32);
      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      } else {
        const distance = Math.abs(targetY - window.scrollY);
        const duration = Math.min(2000, Math.max(800, distance * 0.65));
        animateScrollTo(targetY, duration);
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [isPreloaderDone]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActiveSection(id);
          if (id === 'section-profile') setStance('4');
          if (id === 'section-dimensions') setStance('2');
        });
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.01,
      }
    );

    RAIL_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Preloader onFinish={() => setIsPreloaderDone(true)} />
      <div
        className="min-h-screen flex flex-col bg-light-surface text-light-on-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <QrActionButton onOpen={() => setIsQrOpen(true)} />

        <EditorialScrollRail activeId={activeSection} onNavigate={handleNavigate} />

        {/* Main Split-Screen Scrollytelling Container (Matched Side-by-Side Rows) */}
        <main
          id="top"
          className="flex-1 w-full max-w-[600px] lg:max-w-7xl mx-auto pl-4 pr-11 sm:pl-5 sm:pr-12 lg:pl-page-margin lg:pr-44 divide-y divide-light-outline-variant pb-12 lg:pb-section"
        >
          {/* ROW 01 & 02: Portrait & Dimensions (Left) | Perfil e Identificación + Medidas Físicas (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-page-margin items-start pt-14 pb-8 lg:py-section">
            <PortraitStage stance={stance} onStanceChange={setStance} />

            <div className="lg:col-span-6 flex flex-col divide-y divide-light-outline-variant">
              <ProfileSection />
              <DimensionsSection stance={stance} onStanceChange={setStance} />
            </div>
          </div>

          {/* ROW 03: Routines Visual Card (Left) | 03 Alimentación, Sueño y Paseos (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-page-margin items-start py-8 lg:py-section">
            <RoutinesPlate />
            <RoutinesSection />
          </div>

          {/* ROW 04: Clinical Record Card (Left) | 04 Vacunas, Antipulgas y Veterinario (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-page-margin items-start py-8 lg:py-section">
            <MedicalPlate />
            <MedicalSection />
          </div>

          {/* ROW 05: Bilingual Commands Visual Card (Left) | 05 Comandos Básicos (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-page-margin items-start py-8 lg:py-section">
            <CommandsPlate />
            <CommandsSection />
          </div>

          {/* ROW 06: Privacy-First Radius Map (Left) | Zona de Residencia y Dueño (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-page-margin items-start py-8 lg:py-section">
            <LocationPlate />
            <LocationSection />
          </div>
        </main>

        <EditorialFooter />
      </div>

      <QrPassportModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
    </>
  );
}
