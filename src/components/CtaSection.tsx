import { useEffect, useRef, useState } from "react";

const CtaSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const spaceImageSrc = encodeURI("/pagina espaço.jpeg");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 bg-cover bg-center"
      style={{ backgroundImage: `url("${spaceImageSrc}")` }}
    >
      <div
        className={`relative z-10 container mx-auto max-w-3xl text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif mb-6 sm:mb-8 text-foreground leading-tight">
          Agende sua avaliação e transforme sua{" "}
          <em>autoestima</em>
        </h2>
        <p className="text-black mb-8 sm:mb-12 text-base sm:text-lg font-light max-w-md mx-auto leading-relaxed">
          Dê o primeiro passo rumo à versão mais confiante de você.
        </p>
        <a
          href="https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma avaliação."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-11 bg-background text-foreground px-8 sm:px-12 py-5 rounded-full text-sm font-medium uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-[0.99] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Falar pelo WhatsApp
        </a>
      </div>
    </section>
  );
};

export default CtaSection;
