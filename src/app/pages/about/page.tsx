export default function About() {
  return (
    <section className="min-h-screen bg-background text-foreground py-16 md:py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Título principal */}
        <div className="text-center mb-16 md:mb-20">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-wide uppercase">
            ABOUT ME
          </h1>
          <p className="mt-4 text-2xl md:text-3xl text-muted-foreground">
            A little bit about me
          </p>
          <div className="mt-6 flex justify-center">
            <div className="h-1 w-40 bg-primary rounded-full" />
          </div>
        </div>

        {/* Conteúdo principal */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Coluna esquerda */}
          <div className="space-y-8 md:space-y-10">
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              I am <span className="text-primary">João Santos</span>,
              <br />
              a front-end developer based in Brazil.
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              My journey with programming started early — I built small games using Python and GML before discovering my passion for web development. Since then, I've dedicated myself to front-end development, working with React, Next.js, Angular, TypeScript, and CSS to build real, production-ready projects.
            </p>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              I'm currently open to remote junior positions and freelance projects. I'm reliable, communicative, and committed to delivering clean, functional interfaces.
            </p>

          </div>

          {/* Coluna direita - infos */}
          <div className="space-y-6 text-lg border-t border-border pt-6">
            <div className="flex justify-between pb-4 border-b border-border">
              <span className="text-muted-foreground">Name:</span>
              <span className="font-medium">João Manuel Dos Santos Souza</span>
            </div>
            <div className="flex justify-between pb-4 border-b border-border">
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium">jm0703507@gmail.com</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Age:</span>
              <span className="font-medium">21 years old</span>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="text-center py-8 border-t border-border">
            <div className="text-3xl md:text-3xl font-bold text-primary">Spoken Languages</div>
            <p className="mt-3 text-muted-foreground text-sm md:text-2xl">English and Portuguese(PT-BR)</p>
          </div>
          <div className="text-center py-8 border-t border-border">
            <div className="text-3xl md:text-3xl font-bold text-primary">Nationality</div>
            <p className="mt-3 text-muted-foreground text-sm md:text-2xl">Brazilian</p>
          </div>
          <div className="text-center py-8 border-t border-border">
            <div className="text-3xl md:text-3xl font-bold text-primary">Gender</div>
            <p className="mt-3 text-muted-foreground text-sm md:text-2xl">Male</p>
          </div>
          <div className="text-center py-8 border-t border-border">
            <div className="text-3xl md:text-3xl font-bold text-primary">Favorite Language</div>
            <p className="mt-3 text-muted-foreground text-sm md:text-2xl">Angular</p>
          </div>
        </div>
      </div>
    </section>
  );
}