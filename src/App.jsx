import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';

/**
 * ============================================================================
 * COMPONENTE PRINCIPAL (src/App.jsx)
 * ============================================================================
 * Estructura de página única (Single Page Application) sin router externo.
 * Utiliza HTML semántico (<header>, <main>, <section>, <footer>) y navegación
 * por anclas nativas (#hero, #about, #projects, #skills, #contact).
 */
export function App() {
  return (
    <>
      {/* Barra de navegación superior */}
      <Navbar />

      {/* Contenido principal del portafolio */}
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Pie de página con copyright dinámico y enlaces */}
      <Footer />
    </>
  );
}

export default App;
