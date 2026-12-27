import { useCallback, useState } from "react";
import type { Project } from "./content";
import type { OpenViewer } from "./lib/media";
import { Ghostly } from "./components/Ghostly";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Lightbox } from "./components/Lightbox";
import { Projects } from "./components/Projects";
import { About, Contact, Faq, Footer, Services, Stack } from "./components/Sections";

export default function App() {
  const [viewer, setViewer] = useState<{ items: Project[]; index: number; open: boolean }>({ items: [], index: 0, open: false });

  const openViewer = useCallback<OpenViewer>((items, id) => {
    setViewer({ items, index: Math.max(items.findIndex((p) => p.id === id), 0), open: true });
  }, []);
  const close = useCallback(() => setViewer((v) => ({ ...v, open: false })), []);
  const step = useCallback(
    (by: number) => setViewer((v) => (v.items.length ? { ...v, index: (v.index + by + v.items.length) % v.items.length } : v)),
    [],
  );

  return (
    <>
      <a className="skip" href="#projetos">Pular para os projetos</a>
      <Header />
      <main>
        <Hero onOpen={openViewer} paused={viewer.open} />
        <Projects onOpen={openViewer} />
        <Ghostly />
        <About />
        <Services />
        <Stack />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Lightbox items={viewer.items} index={viewer.index} open={viewer.open} onStep={step} onClose={close} />
    </>
  );
}
