import { useRef, useState, useEffect } from "react";
import { Send, Mail, Linkedin, Instagram, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

type FormData = z.infer<typeof formSchema>;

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

const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";

const ContactSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Erreur réseau");
      toast({ title: "Message envoyé !", description: "Merci, je vous répondrai dans les plus brefs délais." });
      reset();
    } catch {
      toast({ title: "Erreur", description: "Une erreur est survenue. Veuillez réessayer ou m'écrire directement par email.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container-padding mx-auto max-w-[1280px]">
        <div className={`reveal ${isInView ? "reveal--visible" : ""}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-12 leading-[1.15]">
            Travaillons ensemble
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`reveal ${isInView ? "reveal--visible" : ""} reveal--delay-1 space-y-5`}
            noValidate
          >
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                Nom complet
              </label>
              <input
                id="contact-name"
                type="text"
                {...register("name")}
                className="w-full h-11 px-3.5 rounded-lg bg-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/15 transition-all"
                placeholder="Votre nom"
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                {...register("email")}
                className="w-full h-11 px-3.5 rounded-lg bg-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/15 transition-all"
                placeholder="votre@email.com"
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                {...register("message")}
                className="w-full px-3.5 py-3 rounded-lg bg-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/15 transition-all resize-none"
                placeholder="Votre message…"
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              {isSubmitting ? "Envoi en cours…" : "Envoyer"}
            </button>
          </form>

          <div className={`reveal ${isInView ? "reveal--visible" : ""} reveal--delay-2 space-y-8`}>
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                Email direct
              </p>
              <a
                href="mailto:davidmalickbouraima@gmail.com"
                className="text-foreground hover:text-primary transition-colors inline-flex items-center gap-3 text-sm focus-ring rounded-md"
              >
                <Mail className="text-primary shrink-0" size={18} />
                davidmalickbouraima@gmail.com
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                Réseaux professionnels
              </p>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/malick-david-bouraima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-elevated border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all focus-ring"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://instagram.com/md.bouraima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-elevated border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all focus-ring"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <div className="bg-elevated rounded-xl p-6 border border-border card-hover">
              <h3 className="text-base font-semibold text-foreground mb-3">Disponible pour</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {[
                  "Stages en rédaction / agence de presse",
                  "Piges et reportages terrain",
                  "Collaborations éditoriales",
                  "Projets documentaires",
                ].map((item, i) => (
                  <li key={item} style={{ "--i": i } as React.CSSProperties} className={`stagger-item ${isInView ? "reveal--visible" : ""} flex items-start gap-2.5`}>
                    <span className="text-primary mt-[5px] w-1 h-1 rounded-full bg-current shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
