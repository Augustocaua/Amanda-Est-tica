import { useEffect, useRef, useState } from "react";

const items = [
  {
    title: "Atendimento Personalizado",
    description: "Cada protocolo é desenvolvido exclusivamente para você, respeitando suas necessidades e objetivos.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
    ),
  },
  {
    title: "Tecnologia Avançada",
    description: "Equipamentos de última geração para resultados mais rápidos, seguros e eficazes.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
    ),
  },
  {
    title: "Resultados Naturais",
    description: "Nosso foco é realçar o que você tem de mais bonito, preservando sua identidade e expressão.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
    ),
  },
  {
    title: "Ambiente Premium",
    description: "Espaço projetado para proporcionar conforto, privacidade e uma experiência única de bem-estar.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22 16 8"/><path d="m3.47 12.53 5 5"/><path d="m5 21 1.745-1.745"/><path d="m7.5 16.5 1-1"/><path d="m10.47 13.53 5 5"/><path d="M14 6 8 12"/><path d="m17.586 3.414 3 3"/><path d="m19 5-1.745 1.745"/></svg>
    ),
  },
];

const DifferentialsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 px-6 bg-nude-light">
      <div className="container mx-auto max-w-4xl">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm uppercase tracking-[0.3em] text-nude-dark mb-3 font-sans">Por que nos escolher</p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground">
            Nossos diferenciais
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-10">
          {items.map((item, i) => (
            <div
              key={i}
              className={`flex gap-5 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center text-nude-dark">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-serif mb-2 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
