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
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative z-10 container-padding mx-auto w-full max-w-[1280px] text-center">
        <div className="max-w-3xl mx-auto">
          <p className="reveal reveal--visible text-sm md:text-base text-white/70 mb-4 font-medium tracking-wide">
            Journaliste · Reporter d'image · Photojournaliste
          </p>
          <h1 className="reveal reveal--visible text-4xl sm:text-5xl md:text-7xl lg:text-7xl font-bold text-white mb-6 leading-[1.05] tracking-tight max-w-4xl mx-auto">
            Yélian David <span className="text-primary">Bouraima</span>
          </h1>
          <p className="reveal reveal--visible text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Raconter le réel, une image à la fois. Diplômé en journalisme, passionné par le terrain et l'humain.
          </p>
          <div className="reveal reveal--visible flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#videos"
              className="btn-primary text-base px-6 md:px-8 h-11 md:h-12"
            >
              Voir mes travaux
            </a>
            <a
              href="#contact"
              className="btn-secondary text-base border-white/20 text-white/90 hover:bg-white/10 hover:border-white/30 px-6 md:px-8 h-11 md:h-12"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
