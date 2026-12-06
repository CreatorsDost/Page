import { MotionConfig } from "framer-motion";
import {
  Navbar,
  Hero,
  Marquee,
  Management,
  Business,
  Process,
  Creators,
  Pricing,
  FeaturedReels,
  Testimonials,
  FAQ,
  Contact,
  Brands,
  Footer,
} from "./components";
import { ScrollProgress, FloatingWhatsApp } from "./components/ui";

const App = () => (
  <MotionConfig reducedMotion="user">
    <div className="grain relative w-full overflow-x-hidden bg-ink">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Management />
        <Business />
        <Process />
        <Creators />
        <Pricing />
        <FeaturedReels />
        <Testimonials />
        <FAQ />
        <Contact />
        <Brands />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  </MotionConfig>
);

export default App;
