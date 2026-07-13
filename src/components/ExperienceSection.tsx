import { useInView } from "@/hooks/use-in-view";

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

const ExperienceSection = () => {
  const { ref, inView } = useInView("-100px");

  return (
    <section id="experiences" ref={ref} className="py-24 md:py-32 bg-card">
      <div className="container-padding mx-auto max-w-[1400px]">
        <div className={`reveal ${inView ? "reveal--visible" : ""}`}>
          <span className="section-label">Parcours</span>
          <h2 className="section-title">
            Expériences professionnelles
          </h2>
        </div>

        <div className="mt-12 space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              style={{ "--i": i } as React.CSSProperties}
              className={`stagger-item ${inView ? "reveal--visible" : ""} group`}
            >
              <div className="bg-elevated rounded-xl p-6 md:p-8 border border-border card-hover">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3 gap-2">
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{exp.company}</p>
                  </div>
                  <span className="text-xs font-medium text-primary bg-primary/5 px-2.5 py-1 rounded-full border border-primary/10 whitespace-nowrap self-start">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 mt-4">
                  {exp.missions.map((m) => (
                    <li key={m} className="text-sm text-muted-foreground flex items-start gap-3 leading-relaxed">
                      <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
