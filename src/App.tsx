import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Objective } from "./components/Objective";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { SoftSkills } from "./components/SoftSkills";
import { Courses } from "./components/Courses";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <div className="app-bg" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Objective />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <SoftSkills />
        <Courses />
      </main>
      <Footer />
    </>
  );
}
