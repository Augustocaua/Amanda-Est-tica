import heroBg from "@/assets/inicio.jpeg";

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
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-32 text-center max-w-3xl">
        <p className="text-xs uppercase tracking-[0.4em] text-nude-dark mb-8 animate-fade-up font-sans font-medium">
          Amanda Estética
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] mb-8 animate-fade-up-delay-1 text-foreground">
          Realce sua beleza com tecnologia e{" "}
          <em className="text-nude-dark">sofisticação</em>
        </h1>
        <p className="text-base md:text-lg text-muted-foreground mb-12 animate-fade-up-delay-2 font-light max-w-md mx-auto leading-relaxed">
          Tratamentos personalizados que valorizam sua beleza natural, com resultados visíveis e duradouros.
        </p>
        <a
          href="https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma avaliação."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-accent text-accent-foreground px-10 py-4 rounded-full text-sm font-medium uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/25 animate-fade-up-delay-3"
        >
          Agendar avaliação
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
