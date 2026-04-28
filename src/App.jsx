import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from "./pages/Education";

export default function App() {
  return (
    <div className="font-sans theme-bg theme-text">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route
          path="/education"
          element={
            <>
              <Navbar />
              <Education />
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  );
}
