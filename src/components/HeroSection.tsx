import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-journalist.jpg";

const HeroSection = () => {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Journaliste sur le terrain"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="font-body text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Journaliste · Photoreporter · Vidéaste
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight">
            Malick David <span className="text-primary">Bouraima</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Raconter le réel, une image à la fois. Diplômé en journalisme, passionné par le terrain et l'humain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#videos"
              className="gradient-accent text-primary-foreground font-body font-semibold px-8 py-3.5 rounded-md hover:opacity-90 transition-opacity shadow-glow"
            >
              Voir mes travaux
            </a>
            <a
              href="#contact"
              className="border border-border text-foreground font-body font-semibold px-8 py-3.5 rounded-md hover:bg-secondary transition-colors"
            >
              Me contacter
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="text-muted-foreground" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
