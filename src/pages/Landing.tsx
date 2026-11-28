import { motion } from "framer-motion";
import { useEffect } from "react";
import About from "@/components/portfolio/About";
import Certifications from "@/components/portfolio/Certifications";
import Contact from "@/components/portfolio/Contact";
import Expertise from "@/components/portfolio/Expertise";
import Footer from "@/components/portfolio/Footer";
import Hero from "@/components/portfolio/Hero";
import Navbar from "@/components/portfolio/Navbar";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import ExperienceSection from "@/components/portfolio/Experience";
import Freelancing from "@/components/portfolio/Freelancing";

export default function Landing() {
  useEffect(() => {
    document.title =
      "Omkar Naik | Full-stack web developer, React and Next.js";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-paper font-sans text-ink"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-neon focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-[#0b0d13]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <ExperienceSection />
        <Skills />
        <Projects />
        <Freelancing />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}