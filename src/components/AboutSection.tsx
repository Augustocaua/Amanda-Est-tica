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
    <section ref={ref} className="py-32 px-6 bg-nude-light">
      <div className="container mx-auto max-w-5xl">
        <div className={`grid md:grid-cols-2 gap-20 items-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={professionalImg}
              alt="Amanda - Profissional de Estética"
              loading="lazy"
              width={800}
              height={1024}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-nude-dark mb-4 font-sans">Sobre mim</p>
            <h2 className="text-3xl md:text-4xl font-serif mb-8 text-foreground leading-tight">
              Amanda, sua especialista em beleza
            </h2>
            <div className="space-y-5 text-muted-foreground text-sm leading-relaxed font-light">
              <p>
                Há mais de 8 anos cuidando da beleza e autoestima de mulheres que desejam se sentir ainda mais bonitas e confiantes.
              </p>
              <p>
                Minha missão é oferecer tratamentos que respeitam a individualidade de cada pessoa, combinando técnicas avançadas com um olhar cuidadoso para resultados naturais e harmoniosos.
              </p>
              <p>
                Formada em Estética e Cosmetologia, com especializações em harmonização facial e tratamentos corporais de alta performance.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-8 text-center">
              <div>
                <p className="text-3xl font-serif text-foreground">8+</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Anos</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-3xl font-serif text-foreground">2k+</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Clientes</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-3xl font-serif text-foreground">100%</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1">Dedicação</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
