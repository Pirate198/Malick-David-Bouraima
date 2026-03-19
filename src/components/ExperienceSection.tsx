import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Stagiaire reporter vidéo",
    company: "Agence Guinéenne de Presse",
    period: "Sept. 2024 – Déc. 2024",
    missions: [
      "Couverture d'événements politiques et sociaux",
      "Tournage et montage de reportages pour le journal télévisé",
      "Interviews de personnalités et acteurs de terrain",
    ],
  },
  {
    role: "Stagiaire photojournaliste",
    company: "Le Journal de Conakry",
    period: "Mars 2024 – Juin 2024",
    missions: [
      "Reportages photo dans les quartiers populaires",
      "Couverture d'événements culturels et sportifs",
      "Rédaction de légendes et articles courts",
    ],
  },
  {
    role: "Stagiaire rédactrice",
    company: "Radio Liberté FM",
    period: "Oct. 2023 – Janv. 2024",
    missions: [
      "Rédaction de brèves et billets d'information",
      "Préparation et conduite d'interviews radiophoniques",
      "Veille d'actualité et fact-checking",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experiences" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.2em] mb-3">Parcours</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Expériences professionnelles
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-px bg-border" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 * i }}
                className="relative pl-14 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 md:left-3 top-1 w-4 h-4 rounded-full gradient-accent shadow-glow" />

                <div className="bg-elevated rounded-lg p-6 border border-border hover:border-primary/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="text-primary" size={16} />
                      <h3 className="font-display text-lg font-semibold text-foreground">{exp.role}</h3>
                    </div>
                    <span className="font-body text-xs text-primary mt-1 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground mb-3">{exp.company}</p>
                  <ul className="space-y-1.5">
                    {exp.missions.map((m) => (
                      <li key={m} className="font-body text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1.5 shrink-0">•</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
