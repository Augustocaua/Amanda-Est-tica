import { useEffect, useRef, useState } from "react";

const items = [
  "Atendimento personalizado para cada cliente",
  "Tecnologia avançada com equipamentos de última geração",
  "Resultados naturais que preservam sua identidade",
  "Ambiente premium projetado para seu conforto",
];

const DifferentialsSection = () => {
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
    <section ref={ref} className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 bg-background">
      <div className="container mx-auto max-w-3xl">
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] text-nude-dark mb-4 font-sans">Por que nos escolher</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">
            Nossos diferenciais
          </h2>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {items.map((item, i) => (
            <div
              key={i}
              className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <span className="text-xs text-nude-dark font-sans tracking-wider w-full sm:w-8 flex-shrink-0">
                0{i + 1}
              </span>
              <div className="hidden sm:block h-px flex-1 bg-border" />
              <p className="text-foreground text-base sm:text-lg font-serif leading-snug break-words min-w-0">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
