import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import DesignProcess from '@/components/DesignProcess';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Portfolio from '@/components/Portfolio';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <DesignProcess />
      <Skills />
      <Experience />
      <Portfolio />
      <Certificates />
      <Contact />
    </div>
  );
}