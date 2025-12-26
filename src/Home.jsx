import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Education from "./components/Education/Education";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Journey from "./components/Journey/Journey";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Testimonials from "./components/Testimonials/Testimonials";


const Home = () => {
  return (
    <>
   
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Education />
      <Testimonials />
      <Contact />
   
    </>
  );
};

export default Home;
