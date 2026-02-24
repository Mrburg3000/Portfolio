"use client";

import { useState, useEffect } from "react";
import Home from "./pages/home/page";
import About from "./pages/about/page";
import Skills from "./skills/page";
import Projects from "./projects/page";
import { AppSidebar } from "./components/ui/app-sidebar"; // ajuste o caminho

export default function Main() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 } // 60% da seção visível → muda o ativo
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen bg-background w-full">
      {/* Sidebar fixa */}
      <AppSidebar activeSection={activeSection} scrollTo={scrollTo} />

      {/* Conteúdo com scroll */}
      <main className="flex-1 overflow-y-auto">
        <section id="home" className="min-h-screen">
          <Home />
        </section>

        <section id="about" className="min-h-screen">
          <About />
        </section>

        <section id="skills" className="min-h-screen">
          <Skills />
        </section>

        <section id="projects" className="min-h-screen">
          <Projects />
        </section>

        {/* Opcional: seção de contato no final */}
        <section id="contact" className="min-h-screen">
          {/* seu conteúdo de contato */}
        </section>
      </main>
    </div>
  );
}