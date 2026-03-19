import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, Linkedin, Instagram } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.2em] mb-3">Contact</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Travaillons ensemble
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-5"
          >
            <div>
              <label className="font-body text-sm text-muted-foreground mb-1.5 block">Nom complet</label>
              <input
                type="text"
                required
                className="w-full bg-elevated border border-border rounded-md px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label className="font-body text-sm text-muted-foreground mb-1.5 block">Email</label>
              <input
                type="email"
                required
                className="w-full bg-elevated border border-border rounded-md px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label className="font-body text-sm text-muted-foreground mb-1.5 block">Message</label>
              <textarea
                required
                rows={5}
                className="w-full bg-elevated border border-border rounded-md px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Votre message…"
              />
            </div>
            <button
              type="submit"
              className="gradient-accent text-primary-foreground font-body font-semibold px-8 py-3.5 rounded-md hover:opacity-90 transition-opacity shadow-glow flex items-center gap-2"
            >
              <Send size={16} />
              {submitted ? "Envoyé !" : "Envoyer"}
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <p className="font-body text-sm text-dim uppercase tracking-wider mb-4">Email direct</p>
              <a
                href="mailto:malick.bouraima@email.com"
                className="font-body text-foreground hover:text-primary transition-colors flex items-center gap-3"
              >
                <Mail className="text-primary" size={20} />
                malick.bouraima@email.com
              </a>
            </div>

            <div>
              <p className="font-body text-sm text-dim uppercase tracking-wider mb-4">Réseaux professionnels</p>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-elevated border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-elevated border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            <div className="bg-elevated rounded-lg p-6 border border-border">
              <p className="font-display text-lg font-semibold text-foreground mb-2">Disponible pour</p>
              <ul className="space-y-1.5 font-body text-sm text-muted-foreground">
                <li>• Stages en rédaction / agence de presse</li>
                <li>• Piges et reportages terrain</li>
                <li>• Collaborations éditoriales</li>
                <li>• Projets documentaires</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
