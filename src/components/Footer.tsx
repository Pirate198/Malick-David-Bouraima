import { Linkedin, Instagram, Mail } from "lucide-react";

const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="border-t border-border bg-background">
    <div className="container-padding mx-auto max-w-[1400px] py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-display text-lg font-bold tracking-tight text-foreground">
            M<span className="text-primary">.</span>Bouraima
          </p>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-xs">
            Journaliste & photoreporter — raconter le réel, une image à la fois.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Navigation
          </p>
          <ul className="space-y-2">
            {[
              { label: "Accueil", href: "#accueil" },
              { label: "À propos", href: "#apropos" },
              { label: "Vidéos", href: "#videos" },
              { label: "Photos", href: "#photos" },
              { label: "Expériences", href: "#experiences" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Contact
          </p>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:davidmalickbouraima@gmail.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 focus-ring rounded-sm"
              >
                <Mail size={14} />
                davidmalickbouraima@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/malick-david-bouraima"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 focus-ring rounded-sm"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/md.bouraima"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 focus-ring rounded-sm"
              >
                <Instagram size={14} />
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground/70">
          &copy; {currentYear} Malick David Bouraima — Tous droits réservés
        </p>
        <p className="text-xs text-muted-foreground/50">
          Conçu avec passion pour le journalisme
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
