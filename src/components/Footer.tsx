const Footer = () => (
  <footer className="py-8 px-6 bg-background border-t border-border">
    <div className="container mx-auto max-w-5xl text-center">
      <p className="text-xs text-muted-foreground font-light">
        © {new Date().getFullYear()} Amanda Estética. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
