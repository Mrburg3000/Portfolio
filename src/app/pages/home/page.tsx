import { Button } from "../../components/ui/button";

export default function Home() {
  return (
    <section
      className="
        h-svh               
        w-full
        bg-[url('/teclas.png')]   
        bg-cover
        bg-center
        bg-no-repeat
        bg-fixed               
        relative               
        flex items-center justify-center
        overflow-hidden        
      "
    >
      {/* Overlay escuro (ajuda na legibilidade e evita fundo transparente) */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Conteúdo centralizado */}
      <div className="relative z-10 text-center space-y-8 px-6 max-w-3xl">
        
        <h3 className="text-2xl md:text-3xl font-semibold text-white drop-shadow-lg">
          Welcome!
        </h3>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl">
          Front-end Developer
        </h1>

        <Button 
          size="lg" 
          className="text-xl px-10 py-6 hover:bg-gray-200 rounded-full text-primary border-4 border-primary bg-transparent"
        >
          <a 
            href="/English CV João 2026.pdf" 
            download="English CV João 2026.pdf"
          >
            Download Resume
          </a>
        </Button>
      </div>
        
    </section>
    
  );
}