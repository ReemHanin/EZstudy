import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

/** עמוד הבית — מרכיב את הסעיפים לפי הסדר שנקבע בתכנון האתר. */
export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-ivory"
      >
        דילוג לתוכן הראשי
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
