const Footer = () => (
  <footer className="py-8 border-t border-border bg-background">
    <div className="container-padding mx-auto max-w-[1280px] flex flex-col md:flex-row items-center justify-between gap-3">
      <p className="text-sm font-semibold text-foreground tracking-tight">
        MD<span className="text-primary">.</span>Bouraima
      </p>
      <p className="text-xs text-muted-foreground/70">
        © {new Date().getFullYear()} Malick David Bouraima — Tous droits réservés
      </p>
    </div>
  </footer>
);

export default Footer;
