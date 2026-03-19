const Footer = () => (
  <footer className="py-8 border-t border-border bg-background">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-display text-lg font-bold text-foreground">
        M<span className="text-primary">.</span>Bouraima
      </p>
      <p className="font-body text-sm text-muted-foreground">
        © {new Date().getFullYear()} Malick David Bouraima — Tous droits réservés
      </p>
    </div>
  </footer>
);

export default Footer;
