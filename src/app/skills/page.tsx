/* eslint-disable @next/next/no-img-element */
export default function SkillsPage() {
  return (
    <section className="min-h-screen bg-background text-foreground py-16 md:py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Título principal */}
        <div className="text-center mb-16 md:mb-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="text-primary">My</span> Technical Experience / Skills.
          </h1>
          <div className="mt-6 flex justify-center">
            <div className="h-1 w-40 bg-primary rounded-full" />
          </div>
        </div>

        {/* Descrição inicial */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Front-end developer in training with 1 year of dedicated study and hands-on practice. During this time, I have built multiple personal and experimental projects using modern technologies, focusing on clean code, responsive design, performance and accessibility.Below are some of my main specialties, frameworks and languages that I have used most frequently throughout my front-end development journey.
          </p>
        </div>

        {/* Programming Languages */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-center">
            Programming Languages
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 gap-8 md:gap-12 justify-items-center">
            <SkillItem 
              src="html.png" 
              alt="HTML5" 
              name="HTML5" 
            />
            <SkillItem 
              src="css-3.png" 
              alt="CSS3" 
              name="CSS3" 
            />
            <SkillItem 
              src="java-script.png" 
              alt="JavaScript" 
              name="JavaScript" 
            />
            <SkillItem 
              src="typescript.png" 
              alt="TypeScript" 
              name="TypeScript" 
            />
          </div>
        </div>

        {/* Frameworks / Libraries */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-center">
            Frameworks / Libraries
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 justify-items-center">
            <SkillItem src="physics.png" alt="React" name="React" />
            <SkillItem src="next.js.png" alt="Next.js" name="Next.js" />
            <SkillItem src="tailwindcss.png" alt="Tailwind CSS" name="Tailwind CSS" />
            <SkillItem src="bootstrap.png" alt="Bootstrap" name="Bootstrap" />
            <SkillItem src="angular.png" alt="Angular" name="Angular" />
          </div>
        </div>

        {/* Tools & Technologies */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-center">
            Tools & Technologies
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 justify-items-center">
            <SkillItem src="social.png" alt="Git" name="Git" />
            <SkillItem src="github.png" alt="GitHub" name="GitHub" />
            <SkillItem src="visual-studio.png" alt="VS Code" name="VS Code" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Componente reutilizável para cada skill
function SkillItem({ src, alt, name }: { src: string; alt: string; name: string }) {
  return (
    <div className="flex flex-col items-center group">
      <div className="
        w-20 h-20 md:w-24 md:h-24 
        rounded-full 
        bg-muted/20 
        flex items-center justify-center 
        border-2 border-primary/30 
        transition-all duration-300 
        group-hover:border-primary/60 
        group-hover:scale-110
      ">
        <img 
          src={src} 
          alt={alt} 
          className="w-12 h-12 md:w-15 md:h-15 object-contain" 
        />
      </div>
      <p className="mt-4 text-sm md:text-base text-muted-foreground font-medium text-center">
        {name}
      </p>
    </div>
  );
}