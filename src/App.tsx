/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrandStatement } from './components/BrandStatement';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { ReviewsSection } from './components/ReviewsSection';
import { SignatureExperience } from './components/SignatureExperience';
import { StorySection } from './components/StorySection';
import { VisitUsSection } from './components/VisitUsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#120E0B] text-[#F3EBDD]">
      <Navbar />
      <main>
        <Hero />
        <PhilosophySection />
        <SignatureExperience />
        <BrandStatement />
        <MenuSection />
        <StorySection />
        <GallerySection />
        <ReviewsSection />
        <VisitUsSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
