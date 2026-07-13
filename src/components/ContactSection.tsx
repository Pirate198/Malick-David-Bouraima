import { useState } from "react";
import { Send, Mail, Linkedin, Instagram, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { useInView } from "@/hooks/use-in-view";

const formSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

type FormData = z.infer<typeof formSchema>;

const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";

const ContactSection = () => {
  const { ref, inView } = useInView("-100px");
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
      <div className="container-padding mx-auto max-w-[1400px]">
        <div className={`reveal ${inView ? "reveal--visible" : ""}`}>
          <span className="section-label">Contact</span>
          <h2 className="section-title">
            Travaillons ensemble
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mt-8">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={`reveal ${inView ? "reveal--visible" : ""} reveal--delay-1 space-y-5`}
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
                className="w-full h-12 px-4 rounded-xl bg-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/15 transition-all"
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
                className="w-full h-12 px-4 rounded-xl bg-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/15 transition-all"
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
                className="w-full px-4 py-3 rounded-xl bg-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/15 transition-all resize-none"
                placeholder="Votre message…"
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary gap-2 disabled:opacity-60 disabled:cursor-not-allowed h-12 px-6"
            >
              {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              {isSubmitting ? "Envoi en cours…" : "Envoyer le message"}
            </button>
          </form>

          <div className={`reveal ${inView ? "reveal--visible" : ""} reveal--delay-2 space-y-8`}>
            <div className="bg-elevated rounded-xl p-6 md:p-8 border border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-4">Contact direct</h3>
              <a
                href="mailto:davidmalickbouraima@gmail.com"
                className="text-foreground hover:text-primary transition-colors inline-flex items-center gap-3 text-sm focus-ring rounded-md"
              >
                <Mail className="text-primary shrink-0" size={18} />
                davidmalickbouraima@gmail.com
              </a>
            </div>

            <div className="bg-elevated rounded-xl p-6 md:p-8 border border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-4">Réseaux</h3>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/malick-david-bouraima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all focus-ring"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://instagram.com/md.bouraima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all focus-ring"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <div className="bg-elevated rounded-xl p-6 md:p-8 border border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-4">Disponible pour</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  "Stages en rédaction / agence de presse",
                  "Piges et reportages terrain",
                  "Collaborations éditoriales",
                  "Projets documentaires",
                ].map((item, i) => (
                  <li key={item} style={{ "--i": i } as React.CSSProperties} className={`stagger-item ${inView ? "reveal--visible" : ""} flex items-start gap-2.5`}>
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
