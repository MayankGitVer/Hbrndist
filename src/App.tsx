/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmoothScrollProvider } from '@/src/components/layout/SmoothScrollProvider';
import { CustomCursor } from '@/src/components/ui/CustomCursor';
import { Navbar } from '@/src/components/sections/Navbar';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { BrandStatementSection } from '@/src/components/sections/BrandStatementSection';
import { ConnectedEngineSection } from '@/src/components/sections/ConnectedEngineSection';
import { ClinicalImpactSection } from '@/src/components/sections/ClinicalImpactSection';
import { TrustedCliniciansSection } from '@/src/components/sections/TrustedCliniciansSection';
import { CtaPuzzleSection } from '@/src/components/sections/CtaPuzzleSection';
import { FooterSection } from '@/src/components/sections/FooterSection';

export default function App() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Navbar />
        <main>
          <HeroSection />
          <BrandStatementSection />
          <ConnectedEngineSection />
          <TrustedCliniciansSection />
          <ClinicalImpactSection />
          <CtaPuzzleSection />
        </main>
        <FooterSection />
      </div>
    </SmoothScrollProvider>
  );
}
