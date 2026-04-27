import heroBg from "@/assets/inicio.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen supports-[height:100svh]:min-h-svh flex items-center justify-center overflow-hidden">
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

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-24 sm:py-28 md:py-32 text-center max-w-3xl">
        <p className="text-xs uppercase tracking-[0.4em] text-nude-dark mb-8 animate-fade-up font-sans font-medium">
          Amanda Estética
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] mb-6 sm:mb-8 animate-fade-up-delay-1 text-foreground">
          Realce sua beleza com tecnologia e{" "}
          <em className="text-nude-dark">sofisticação</em>
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground mb-10 sm:mb-12 animate-fade-up-delay-2 font-light max-w-md mx-auto leading-relaxed">
          Tratamentos personalizados que valorizam sua beleza natural, com resultados visíveis e duradouros.
        </p>
        <a
          href="https://wa.me/5500000000000?text=Olá! Gostaria de agendar uma avaliação."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-11 bg-accent text-accent-foreground px-8 sm:px-10 py-4 rounded-full text-sm font-medium uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-[0.99] hover:shadow-lg hover:shadow-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-fade-up-delay-3"
        >
          Agendar avaliação
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
