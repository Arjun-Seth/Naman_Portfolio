import Hero from "@/components/sections/Hero";
import Showreel from "@/components/sections/Showreel";
import TrustedBy from "@/components/sections/TrustedBy";
import SelectedWork from "@/components/sections/SelectedWork";
import ShortFormContent from "@/components/sections/ShortFormContent";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

/**
 * Main Portfolio Page
 * Single-page layout with all sections stacked vertically
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0E0E0E]">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Showreel Section */}
      <Showreel />

      {/* 3. Trusted By (Client Logos) */}
      <TrustedBy />

      {/* 4. Selected Work */}
      <SelectedWork />

      {/* 5. Short-Form Content */}
      <ShortFormContent />

      {/* 6. About Section */}
      <About />

      {/* 7. Testimonials */}
      <Testimonials />

      {/* 8. Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
