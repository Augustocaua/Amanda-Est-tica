import { useEffect, useRef, useState } from "react";
import professionalImg from "@/assets/professional.jpg";

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img
                src={professionalImg}
                alt="Amanda - Profissional de Estética"
                loading="lazy"
                width={800}
                height={1024}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-primary/30 -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-gold-light -z-10" />
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-nude-dark mb-3 font-sans">Sobre mim</p>
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-foreground">
              Amanda, sua especialista em beleza
            </h2>
            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed font-light">
              <p>
                Há mais de 8 anos cuidando da beleza e autoestima de mulheres que desejam se sentir ainda mais bonitas e confiantes.
              </p>
              <p>
                Minha missão é oferecer tratamentos que respeitam a individualidade de cada pessoa, combinando técnicas avançadas com um olhar cuidadoso para resultados naturais e harmoniosos.
              </p>
              <p>
                Formada em Estética e Cosmetologia, com especializações em harmonização facial e tratamentos corporais de alta performance. Cada protocolo é pensado com carinho e precisão para você.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl font-serif text-foreground">8+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Anos</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-serif text-foreground">2k+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Clientes</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-serif text-foreground">100%</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Dedicação</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
