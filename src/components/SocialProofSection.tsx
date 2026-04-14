import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Mariana S.",
    text: "Minha pele nunca esteve tão bonita! O atendimento é impecável e os resultados superaram todas as minhas expectativas.",
    rating: 5,
  },
  {
    name: "Carolina L.",
    text: "A harmonização ficou tão natural que todos elogiam, mas ninguém sabe o que mudou. Esse é o diferencial de um trabalho bem feito.",
    rating: 5,
  },
  {
    name: "Fernanda R.",
    text: "Ambiente acolhedor, profissional atenciosa e resultados incríveis. Me sinto renovada após cada sessão.",
    rating: 5,
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-1 mb-3">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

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
    <section ref={ref} className="py-24 px-6 bg-nude-light">
      <div className="container mx-auto max-w-5xl">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm uppercase tracking-[0.3em] text-nude-dark mb-3 font-sans">Depoimentos</p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground">
            O que nossas clientes dizem
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-card p-8 rounded-2xl shadow-sm transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <StarRating count={t.rating} />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-light italic">
                "{t.text}"
              </p>
              <p className="text-foreground font-medium text-sm">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
