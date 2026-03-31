/* eslint-disable @next/next/no-img-element */
import { Button } from "../components/ui/button";

// app/projects/page.tsx
export default function ProjectsPage() {
  const projects = [
    {
      title: "Chronos Pomodoro - A Time Management App",
      description:
        "A modern and intuitive Pomodoro timer application designed to boost productivity and help users manage their time effectively. Built with React and Next.js.",
      techIcons: [
        "physics.png",
        "next.js.png",
        "typescript.png",
        "java-script.png",
      ],
      buttonText: "Visit Project",
      link: "https://chronos-pomodoro-black.vercel.app",
      disabled: false,
    },
    {
      title: "Chaos Witch E-book - A SPA for a Fictional E-book",
      description:
        "A single-page application (SPA) designed to showcase and promote the e-book 'Chaos Witch'.",
      techIcons: [
        "html.png",
        "sass.png",
        "bootstrap.png",
      ],
      buttonText: "Visit Project",
      link: "https://chaos-witch-ebook.vercel.app",
    },
    {
      title: "Guide Souls - A Guide for a Video Game",
      description:
        "A comprehensive guide for the video game 'Dark Souls'.",
      techIcons: [
        "physics.png",
        "java-script.png",
        "css3.png",
        "youtube.png",
      ],
      buttonText: "Visit Project",
      link: "https://dark-souls-wiki-drab.vercel.app",
    },
    {
      title: "Fiery Design - A SPA for a design Agency",
      description:
        "A modern and visually appealing single-page application (SPA) designed for a design agency.",
      techIcons: [
        "java-script.png",
        "html.png",
        "css3.png",
      ],
      buttonText: "Visit Project",
      link: "https://fiery-design.vercel.app",
    },
    {
      title: "Tech Gargoyles - A SPA for a Technology Studio",
      description:
        "Institutional website for a technology studio. Made with HTML and CSS.",
      techIcons: [
        "css3.png",
        "html.png",
      ],
      buttonText: "Visit Project",
      link: "https://tech-gargoyles.vercel.app",
    },
    {
      title: "CodeLeap Network - A Social Network",
      description:
        "A simple social network built with Next.js, TypeScript, and plain CSS — no backend or database required. Everything persists via local storage.",
      techIcons: [
        "physics.png",
        "typescript.png",
        "html.png",
        "css3.png",
      ],
      buttonText: "Visit Project",
      link: "https://code-leap-network-pi.vercel.app",
    },
  ];

  return (
    <section className="min-h-screen bg-background text-foreground py-16 md:py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Título principal */}
        <div className="text-center mb-16 md:mb-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="text-primary">My</span> Projects
          </h1>
          <div className="mt-6 flex justify-center">
            <div className="h-1 w-32 bg-primary rounded-full" />
          </div>
        </div>

        {/* Descrição inicial */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Below are some of the projects I have built during my front-end development journey. These projects showcase my skills in creating modern, responsive, and user-friendly web applications using various technologies and frameworks. Each project reflects my dedication to clean code, performance, and accessibility.
          </p>
        </div>

        {/* Grid de projetos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-card 
                border border-border 
                rounded-xl 
                overflow-hidden 
                shadow-sm 
                hover:shadow-md 
                transition-all duration-300
              "
            >
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm md:text-base mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Ícones das tecnologias */}
                <div className="flex flex-wrap gap-3 mb-8 justify-center">
                  {project.techIcons.map((iconSrc, i) => (
                    <div
                      key={i}
                      className="
                        w-10 h-10 md:w-12 md:h-12 
                        rounded-full 
                        bg-muted/20 
                        flex items-center justify-center 
                        border border-primary/20 
                        transition-all duration-300 
                        hover:border-primary/50 
                        hover:scale-110
                      "
                    >
                      <img
                        src={iconSrc}
                        alt="tech icon"
                        className="w-6 h-6 md:w-8 md:h-8 object-contain"
                      />
                    </div>
                  ))}
                </div>

                {/* Botão */}
                <Button
                  variant="default"
                  className="
                    w-full 
                    bg-primary 
                    hover:bg-primary/90 
                    text-primary-foreground 
                    font-medium
                  "
                  disabled={project.disabled}
                  asChild={!project.disabled}
                >
                  {project.disabled ? (
                    <span>Confidential (NDA)</span>
                  ) : (
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.buttonText}
                    </a>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}