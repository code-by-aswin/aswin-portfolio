import About from '@/components/sections/About';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Strengths from '@/components/sections/Strengths';
import TopNavbar from '@/components/ui/TopNavbar';

const Page = () => {
  return (
    <>
      <TopNavbar />
      <main className="min-h-screen bg-background text-white overflow-x-hidden">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Strengths />
        <Contact />
      </main>
    </>
  );
};

export default Page;
