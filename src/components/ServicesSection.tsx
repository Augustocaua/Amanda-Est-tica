import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Limpeza de Pele",
    description: "Pele renovada e luminosa com protocolos que removem impurezas e estimulam a regeneração celular.",
  },
  {
    title: "Harmonização Facial",
    description: "Realce seus traços com técnicas precisas e resultados naturais que respeitam a harmonia do seu rosto.",
  },
  {
    title: "Tratamentos Corporais",
    description: "Protocolos corporais que combinam tecnologia de ponta com cuidado artesanal para resultados visíveis.",
  },
  {
    title: "Skincare Avançado",
    description: "Protocolos personalizados com dermocosméticos de alta performance para uma pele saudável e radiante.",
  },
];

const ServicesSection = () => {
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
    <section ref={ref} className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 bg-nude-light">
      <div className="container mx-auto max-w-3xl">
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs uppercase tracking-[0.4em] text-nude-dark mb-4 font-sans">Serviços</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">
            Cuidados que transformam
          </h2>
        </div>

        <div className="divide-y divide-border">
          {services.map((s, i) => (
            <div
              key={i}
              className={`py-8 sm:py-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <h3 className="text-xl md:text-2xl font-serif mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed font-light max-w-lg">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
