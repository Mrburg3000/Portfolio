import { Button } from "../../components/ui/button";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-secondary text-foreground flex items-center justify-center py-16 md:py-24 px-6">
      <div className="max-w-4xl w-full text-center">
        {/* Título principal */}
        <div className="mb-16 md:mb-20">
          <p className="mt-8 text-2xl md:text-3xl font-medium">
            Get in Touch
          </p>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-32 bg-primary rounded-full" />
          </div>
        </div>

        {/* Conteúdo central */}
        <div className="space-y-12 md:space-y-16">
          {/* Email */}
          <div>
            <a
              href="mailto:jm0703507@gmail.com"
              className="flex items-center justify-center gap-3 text-xl md:text-2xl text-muted-foreground hover:text-primary transition-colors"
            >
              jm0703507@gmail.com
            </a>
          </div>

          </div>

          {/* Redes sociais */}
          <div className="pt-12">
            <p className="text-xl md:text-2xl text-muted-foreground mb-6">
              CONTACT ME!
            </p>
            <div className="flex justify-center gap-6 md:gap-10">
              {[
                { icon: "GitHub", href: "https://github.com/Mrburg3000" },
                { icon: "LinkedIn", href: "https://www.linkedin.com/in/joão-santos-009755371" },
                { icon: "Instagram", href: "https://www.instagram.com/jota_solid935/" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    text-3xl md:text-4xl 
                    text-muted-foreground 
                    hover:text-primary 
                    transition-colors
                  "
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}