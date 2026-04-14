import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Clínica de estética premium"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-nude-dark mb-4 animate-fade-up font-sans font-medium">
            Amanda Estética
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-6 animate-fade-up-delay-1 text-foreground">
            Realce sua beleza com tecnologia e{" "}
            <span className="italic text-nude-dark">sofisticação</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 animate-fade-up-delay-2 font-light max-w-lg">
            Tratamentos personalizados que valorizam sua beleza natural, com resultados visíveis e duradouros.
          </p>
          <a
            href="https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma avaliação."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/30 animate-fade-up-delay-3"
          >
            Agendar avaliação
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
