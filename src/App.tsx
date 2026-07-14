import { useLenis } from './hooks/useLenis';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  useLenis();

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />

      {/* Background layers */}
      <div className="grid-bg" />
      <div className="dots-bg" />
      <div className="blob bg-accent w-[28rem] h-[28rem] top-[-6rem] left-[-6rem] animate-blob-drift" />
      <div className="blob bg-accent2 w-[32rem] h-[32rem] bottom-[-8rem] right-[-8rem] animate-blob-drift" style={{ animationDelay: '4s' }} />
      <ParticlesBackground />
      <div className="grain" />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
