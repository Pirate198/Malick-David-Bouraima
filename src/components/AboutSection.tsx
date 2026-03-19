import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Video, Mic, PenTool, Globe, Shield } from "lucide-react";

const skills = [
  { icon: Camera, label: "Photojournalisme" },
  { icon: Video, label: "Reportage vidéo" },
  { icon: Mic, label: "Interview terrain" },
  { icon: PenTool, label: "Rédaction" },
  { icon: Globe, label: "Montage vidéo" },
  { icon: Shield, label: "Éthique journalistique" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="apropos" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.2em] mb-3">À propos</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Une passion pour<br />le terrain
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="font-body text-muted-foreground leading-relaxed text-base md:text-lg">
              Titulaire d'une <strong className="text-foreground">licence en journalisme</strong>, j'ai forgé mes compétences
              à travers plusieurs stages professionnels au sein de rédactions et d'agences de presse. Mon approche est
              fondée sur la rigueur, l'authenticité et la proximité avec les sujets que je couvre.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed text-base md:text-lg">
              Spécialisée en <strong className="text-foreground">reportage vidéo et photojournalisme</strong>, je crois en
              la puissance de l'image pour raconter des histoires qui comptent. Chaque reportage est une immersion, chaque
              cliché une vérité capturée.
            </p>
            <div className="pt-4">
              <p className="font-body text-sm text-dim uppercase tracking-wider mb-3">Valeurs</p>
              <div className="flex flex-wrap gap-3">
                {["Vérité", "Terrain", "Humanité", "Rigueur", "Engagement"].map((val) => (
                  <span
                    key={val}
                    className="px-4 py-1.5 rounded-full border border-border text-sm font-body text-muted-foreground"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <p className="font-body text-sm text-dim uppercase tracking-wider mb-6">Compétences clés</p>
            <div className="grid grid-cols-2 gap-4">
              {skills.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="bg-elevated rounded-lg p-4 flex items-center gap-3 border border-border hover:border-primary/40 transition-colors"
                >
                  <Icon className="text-primary shrink-0" size={20} />
                  <span className="font-body text-sm text-foreground">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
