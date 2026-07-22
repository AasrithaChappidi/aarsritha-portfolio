import Background from "../components/background/Background";
import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Services from "../components/services/Services";
import Skills from "../components/skills/Skills";
import Portfolio from "../components/portfolio/Portfolio";
import Showcase from "../components/showcase/Showcase";
import Testimonials from "../components/testimonials/Testimonials";
import Contact from "../components/contact/Contact";
import Footer from "../components/footer/Footer";
import ScrollProgress from "../components/ui/ScrollProgress";
import Loader from "../components/loader/Loader";
import BackToTop from "../components/ui/BackToTop";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function Home() {
  return (
    <>
      {/* Global UI */}
      <ScrollProgress />
      <Background />
      <Loader />
      <ThemeToggle />

      {/* Website */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Portfolio />
        <Showcase />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <BackToTop />
    </>
  );
}