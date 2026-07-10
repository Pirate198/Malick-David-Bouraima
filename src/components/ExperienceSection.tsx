import { useRef, useEffect, useState } from "react";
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
    role: "Stagiaire rédacteur",
    company: "Radio Liberté FM",
    period: "Oct. 2023 – Janv. 2024",
    missions: [
      "Rédaction de brèves et billets d'information",
      "Préparation et conduite d'interviews radiophoniques",
      "Veille d'actualité et fact-checking",
    ],
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { rootMargin: "-100px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

const ExperienceSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref);

  return (
    <section id="experiences" ref={ref} className="py-24 md:py-32 bg-card">
      <div className="container-padding mx-auto max-w-[1280px]">
        <div className={`reveal ${isInView ? "reveal--visible" : ""}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-12 leading-[1.15]">
            Expériences professionnelles
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-[1.5px] bg-border rounded-full" />

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <div
                key={exp.company}
                style={{ "--i": i } as React.CSSProperties}
                className={`stagger-item ${isInView ? "reveal--visible" : ""} relative pl-14 md:pl-16`}
              >
                <div className="absolute left-[13px] md:left-[17px] top-[7px] w-[13px] h-[13px] rounded-full bg-primary ring-[4px] ring-card" />

                <div className="bg-elevated rounded-xl p-5 md:p-6 border border-border card-hover">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2 gap-1">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="text-primary shrink-0 mt-0.5" size={15} />
                      <h3 className="text-base md:text-lg font-semibold text-foreground">{exp.role}</h3>
                    </div>
                    <span className="text-xs font-medium text-primary/80 mt-1 md:mt-0.5 ml-7 md:ml-0">{exp.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 ml-7">{exp.company}</p>
                  <ul className="space-y-2 ml-7">
                    {exp.missions.map((m) => (
                      <li key={m} className="text-sm text-muted-foreground flex items-start gap-3 leading-relaxed">
                        <span className="text-primary mt-2 shrink-0 w-1 h-1 rounded-full bg-current" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
