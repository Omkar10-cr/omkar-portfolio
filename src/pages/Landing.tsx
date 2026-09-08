import { motion } from "framer-motion";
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

export default function Landing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-paper font-sans text-ink"
    >
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <ExperienceSection />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}