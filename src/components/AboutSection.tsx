import { useRef, useEffect, useState } from "react";
import { Camera, Video, Mic, PenTool, Globe, Shield } from "lucide-react";

const skills = [
  { icon: Camera, label: "Photojournalisme et événementiel" },
  { icon: Video, label: "Montage vidéo" },
  { icon: Mic, label: "Magazine radiophoniques" },
  { icon: PenTool, label: "Rédaction d'articles" },
  { icon: Globe, label: "Reportage télévisé" },
  { icon: Shield, label: "Éthique journalistique" },
];

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { rootMargin: "-80px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref);

  return (
    <section id="apropos" ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container-padding mx-auto max-w-[1280px]">
        <div className={`reveal ${isInView ? "reveal--visible" : ""}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-12 leading-[1.15] tracking-tight">
            Une passion pour <br className="hidden sm:block" />le terrain
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <div className={`reveal ${isInView ? "reveal--visible" : ""} reveal--delay-1 space-y-6`}>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              Titulaire d'une <strong className="text-foreground font-semibold">licence en journalisme</strong>, j'ai forgé mes compétences
              à travers plusieurs stages professionnels au sein de rédactions et d'agences de presse. Mon approche est
              fondée sur la rigueur, l'authenticité et la proximité avec les sujets que je couvre.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              Spécialisé en <strong className="text-foreground font-semibold">reportage vidéo et photojournalisme</strong>, je crois en
              la puissance de l'image pour raconter des histoires qui comptent. Chaque reportage est une immersion, chaque
              cliché une vérité capturée.
            </p>
            <div className="pt-4">
              <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-widest">
                Valeurs
              </p>
              <div className="flex flex-wrap gap-2">
                {["Vérité", "Terrain", "Humanité", "Rigueur", "Engagement"].map((val) => (
                  <span
                    key={val}
                    className="px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground/80"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={`reveal ${isInView ? "reveal--visible" : ""} reveal--delay-2`}>
            <p className="text-xs font-semibold text-muted-foreground mb-5 uppercase tracking-widest">
              Compétences clés
            </p>
            <div className="grid grid-cols-2 gap-3">
              {skills.map(({ icon: Icon, label }, i) => (
                <div
                  key={label}
                  style={{ "--i": i } as React.CSSProperties}
                  className={`stagger-item ${isInView ? "reveal--visible" : ""} bg-elevated rounded-lg p-3.5 md:p-4 flex items-center gap-3 border border-border card-hover`}
                >
                  <Icon className="text-primary shrink-0" size={18} />
                  <span className="text-sm text-foreground leading-snug font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
