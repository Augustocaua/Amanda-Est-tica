import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Mariana S.",
    text: "Minha pele nunca esteve tão bonita. O atendimento é impecável e os resultados superaram todas as minhas expectativas.",
  },
  {
    name: "Carolina L.",
    text: "A harmonização ficou tão natural que todos elogiam, mas ninguém sabe o que mudou. Esse é o diferencial de um trabalho bem feito.",
  },
  {
    name: "Fernanda R.",
    text: "Ambiente acolhedor, profissional atenciosa e resultados incríveis. Me sinto renovada após cada sessão.",
  },
];

const SocialProofSection = () => {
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
      <div className="container mx-auto max-w-4xl">
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs uppercase tracking-[0.4em] text-nude-dark mb-4 font-sans">Depoimentos</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">
            O que nossas clientes dizem
          </h2>
        </div>

        <div className="space-y-10 sm:space-y-12 lg:space-y-16">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`text-center max-w-2xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <p className="text-lg sm:text-xl md:text-2xl font-serif text-foreground/80 leading-relaxed mb-5 sm:mb-6 italic">
                "{t.text}"
              </p>
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-sans">
                — {t.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
