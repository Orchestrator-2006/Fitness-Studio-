import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { BrandIntroSection } from './components/sections/BrandIntroSection';
import { CoachingSection } from './components/sections/CoachingSection';
import { FacilitiesSection } from './components/sections/FacilitiesSection';
import { HeroSection } from './components/sections/HeroSection';
import { PricingSection } from './components/sections/PricingSection';
import { VisitStudioSection } from './components/sections/VisitStudioSection';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BrandIntroSection />
        <FacilitiesSection />
        <CoachingSection />
        <PricingSection />
        <VisitStudioSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
