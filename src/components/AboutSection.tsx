import { Camera, Video, Mic, PenTool, Globe, Shield } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const skills = [
  { icon: Camera, label: "Photojournalisme et événementiel" },
  { icon: Video, label: "Montage vidéo" },
  { icon: Mic, label: "Magazines radiophoniques" },
  { icon: PenTool, label: "Rédaction d'articles" },
  { icon: Globe, label: "Reportage télévisé" },
  { icon: Shield, label: "Éthique journalistique" },
];

const AboutSection = () => {
  const { ref, inView } = useInView("-80px");

  return (
    <section id="apropos" ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container-padding mx-auto max-w-[1400px]">
        <div className={`reveal ${inView ? "reveal--visible" : ""}`}>
          <span className="section-label">À propos</span>
          <h2 className="section-title">
            Une passion pour le terrain
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mt-8">
          <div className={`reveal ${inView ? "reveal--visible" : ""} reveal--delay-1 space-y-6`}>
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
            <div className="pt-4 flex flex-wrap gap-2">
              {["Vérité", "Terrain", "Humanité", "Rigueur", "Engagement"].map((val) => (
                <span
                  key={val}
                  className="px-3 py-1.5 rounded-full bg-primary/5 text-primary text-xs font-medium border border-primary/10"
                >
                  {val}
                </span>
              ))}
            </div>
          </div>

          <div className={`reveal ${inView ? "reveal--visible" : ""} reveal--delay-2`}>
            <p className="text-sm font-medium text-muted-foreground mb-5">
              Compétences clés
            </p>
            <div className="grid grid-cols-2 gap-3">
              {skills.map(({ icon: Icon, label }, i) => (
                <div
                  key={label}
                  style={{ "--i": i } as React.CSSProperties}
                  className={`stagger-item ${inView ? "reveal--visible" : ""} bg-elevated rounded-xl p-4 flex items-center gap-3 border border-border card-hover`}
                >
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="text-primary" size={16} />
                  </div>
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
