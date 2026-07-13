import heroImage from "@/assets/hero-journalist.jpg";

const HeroSection = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-background/60" />
      </div>

      <div className="relative z-10 container-padding mx-auto w-full max-w-[1400px] text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80 text-xs font-medium mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Journaliste · Reporter d'image · Photojournaliste
          </div>

          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-white mb-6 leading-[1.05] tracking-[-0.03em] animate-slide-up">
            Yélian David <span className="text-primary">Bouraima</span>
          </h1>

          <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: "0.15s" }}>
            Raconter le réel, une image à la fois. Diplômé en journalisme, passionné par le terrain et l'humain.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <a
              href="#videos"
              className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 transition-all focus-ring"
            >
              Voir mes travaux
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center h-12 px-8 rounded-xl border border-white/20 text-white/90 font-medium text-sm hover:bg-white/10 hover:border-white/30 transition-all focus-ring"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
