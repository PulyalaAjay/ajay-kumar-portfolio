import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GitHubStats } from './components/GitHubStats';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { Skills } from './components/Skills';
import { useActiveSection } from './hooks/useActiveSection';

const TRACKED_SECTIONS = ['home', 'about', 'skills', 'projects', 'resume', 'contact'];

export default function App() {
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubStats />
        <Certifications />
        <Achievements />
        <ResumeSection />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
