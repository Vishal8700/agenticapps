import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import HeroScroll from './components/HeroScroll';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Activate Lenis smooth scroll across the entire page
  useSmoothScroll();

  return (
    <div style={{ background: '#050505', minHeight: '100vh' }}>
      <Navbar />
      <HeroScroll />
      <Services />
      <Work />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
