import { useRef, useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import photo1 from "@/assets/photo-reportage-1.jpg";
import photo2 from "@/assets/photo-reportage-2.jpg";
import photo3 from "@/assets/photo-reportage-3.jpg";
import photo4 from "@/assets/photo-reportage-4.jpg";
import photo5 from "@/assets/photo-reportage-5.jpg";
import photo6 from "@/assets/photo-reportage-6.jpg";

const photos = [
  { src: photo1, title: "Marche citoyenne", location: "Conakry", caption: "Des milliers de voix unies pour la paix" },
  { src: photo2, title: "Corvée d'eau", location: "Zone rurale", caption: "Le quotidien des femmes en milieu rural" },
  { src: photo3, title: "Marché central", location: "Bamako", caption: "Les couleurs et saveurs du commerce local" },
  { src: photo4, title: "Jeux d'enfants", location: "Quartier populaire", caption: "L'innocence au milieu du chaos" },
  { src: photo5, title: "Pêcheurs à l'aube", location: "Fleuve Niger", caption: "Silhouettes dorées sur les eaux calmes" },
  { src: photo6, title: "Centre de santé", location: "Province", caption: "L'accès aux soins, un défi permanent" },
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

const PhotoPortfolio = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const navigate = useCallback((dir: number) => {
    setLightbox((prev) => {
      if (prev === null) return null;
      return (prev + dir + photos.length) % photos.length;
    });
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape": setLightbox(null); break;
        case "ArrowLeft": navigate(-1); break;
        case "ArrowRight": navigate(1); break;
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [lightbox, navigate]);

  useEffect(() => {
    if (lightbox !== null) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      lightboxRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  const focusTrap = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !lightboxRef.current) return;
    const focusable = lightboxRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  return (
    <section id="photos" ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container-padding mx-auto max-w-[1280px]">
        <div className={`reveal ${isInView ? "reveal--visible" : ""}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-12 leading-[1.15]">
            Galerie photo
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <button
              key={photo.title}
              onClick={() => setLightbox(i)}
              style={{ "--i": i } as React.CSSProperties}
              className={`stagger-item ${isInView ? "reveal--visible" : ""} group relative aspect-square overflow-hidden rounded-xl bg-muted focus-ring`}
              aria-label={`Voir ${photo.title} — ${photo.location}`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end">
                <div className="p-4">
                  <p className="text-sm font-semibold text-white">{photo.title}</p>
                  <p className="text-xs text-white/70">{photo.location}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo : ${photos[lightbox].title}`}
          tabIndex={-1}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 lightbox-enter"
          onClick={() => setLightbox(null)}
          onKeyDown={focusTrap}
        >
          <button
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all focus-ring"
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
          >
            <X size={24} />
          </button>

          <button
            className="absolute left-2 md:left-6 w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all focus-ring"
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            aria-label="Photo précédente"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            className="absolute right-2 md:right-6 w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all focus-ring"
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            aria-label="Photo suivante"
          >
            <ChevronRight size={28} />
          </button>

          <div className="flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[lightbox].src}
              alt={photos[lightbox].title}
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
            <div className="mt-5 text-center max-w-lg">
              <p className="text-lg font-semibold text-white">{photos[lightbox].title}</p>
              <p className="text-sm text-white/70 mt-1">{photos[lightbox].caption}</p>
              <p className="text-xs text-white/50 mt-1">{photos[lightbox].location}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoPortfolio;
