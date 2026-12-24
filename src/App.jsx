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

export default function App() {
  const [stance, setStance] = useState('4');
  const [activeSection, setActiveSection] = useState('section-profile');
  const [isQrOpen, setIsQrOpen] = useState(false);

  const handleNavigate = useCallback((targetId) => {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(targetId);
    if (targetId === 'section-profile') setStance('4');
    if (targetId === 'section-dimensions') setStance('2');
  }, []);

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
      <div
        className="min-h-screen flex flex-col bg-light-surface text-light-on-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <QrActionButton onOpen={() => setIsQrOpen(true)} />

        <EditorialScrollRail activeId={activeSection} onNavigate={handleNavigate} />

        {/* Main Split-Screen Scrollytelling Container (Matched Side-by-Side Rows) */}
        <main
          id="top"
          className="flex-1 w-full max-w-7xl mx-auto pl-gutter-md pr-12 sm:pl-gutter-lg sm:pr-14 lg:pl-page-margin lg:pr-44 divide-y divide-light-outline-variant pb-section"
        >
          {/* ROW 01 & 02: Portrait & Dimensions (Left) | Perfil e Identificación + Medidas Físicas (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-page-margin items-start pt-16 pb-gutter-xl lg:py-section">
            <PortraitStage stance={stance} onStanceChange={setStance} />

            <div className="lg:col-span-6 flex flex-col divide-y divide-light-outline-variant">
              <ProfileSection />
              <DimensionsSection stance={stance} onStanceChange={setStance} />
            </div>
          </div>

          {/* ROW 03: Routines Visual Card (Left) | 03 Alimentación, Sueño y Paseos (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-page-margin items-start py-gutter-xl lg:py-section">
            <RoutinesPlate />
            <RoutinesSection />
          </div>

          {/* ROW 04: Clinical Record Card (Left) | 04 Vacunas, Antipulgas y Veterinario (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-page-margin items-start py-gutter-xl lg:py-section">
            <MedicalPlate />
            <MedicalSection />
          </div>

          {/* ROW 05: Bilingual Commands Visual Card (Left) | 05 Comandos Básicos (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-page-margin items-start py-gutter-xl lg:py-section">
            <CommandsPlate />
            <CommandsSection />
          </div>

          {/* ROW 06: Privacy-First Radius Map (Left) | Zona de Residencia y Dueño (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-page-margin items-start py-gutter-xl lg:py-section">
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
