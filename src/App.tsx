import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { About, Contact, Faq, Footer, Services, Stack } from "./components/Sections";

export default function App() {
  return (
    <>
      <a className="skip" href="#projetos">Pular para os projetos</a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Services />
        <Stack />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
