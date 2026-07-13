import { useRef, useEffect, useState, useCallback } from "react";
import { Play, X } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const videos = [
  {
    title: "Marche pour la paix à Conakry",
    date: "Mars 2025",
    description: "Couverture de la mobilisation citoyenne dans les rues de la capitale.",
    videoId: "dQw4w9WgXcQ",
  },
  {
    title: "L'accès à l'eau en zone rurale",
    date: "Janvier 2025",
    description: "Reportage sur les défis quotidiens des communautés isolées.",
    videoId: "dQw4w9WgXcQ",
  },
  {
    title: "Les artisans du marché central",
    date: "Novembre 2024",
    description: "Portrait croisé de trois artisans qui font vivre l'économie locale.",
    videoId: "dQw4w9WgXcQ",
  },
];

const VideoPortfolio = () => {
  const { ref, inView } = useInView("-80px");
  const [featured, ...rest] = videos;
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setActiveVideo(null), []);

  useEffect(() => {
    if (!activeVideo) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handler);
    previousFocusRef.current = document.activeElement as HTMLElement;
    modalRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [activeVideo, close]);

  const focusTrap = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !modalRef.current) return;
    const focusable = modalRef.current.querySelectorAll<HTMLElement>(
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
    <section id="videos" ref={ref} className="py-24 md:py-32 bg-card">
      <div className="container-padding mx-auto max-w-[1400px]">
        <div className={`reveal ${inView ? "reveal--visible" : ""}`}>
          <span className="section-label">Réalisations</span>
          <h2 className="section-title">
            Reportages vidéo
          </h2>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-5">
          <button
            onClick={() => setActiveVideo(featured.videoId)}
            style={{ "--i": 0 } as React.CSSProperties}
            className={`stagger-item ${inView ? "reveal--visible" : ""} group relative bg-elevated rounded-xl overflow-hidden border border-border card-hover md:col-span-2 lg:col-span-1 lg:row-span-2 text-left w-full`}
          >
            <div className="relative aspect-video lg:aspect-[4/3] bg-muted overflow-hidden">
              <img
                src={`https://img.youtube.com/vi/${featured.videoId}/maxresdefault.jpg`}
                alt=""
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all shadow-lg backdrop-blur-sm">
                  <Play className="text-primary-foreground ml-0.5" size={22} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full inline-block mb-2">{featured.date}</span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{featured.title}</h3>
                <p className="text-sm text-white/70 max-w-md leading-relaxed">{featured.description}</p>
              </div>
            </div>
          </button>

          {rest.map((video, i) => (
            <button
              key={video.title}
              onClick={() => setActiveVideo(video.videoId)}
              style={{ "--i": i + 1 } as React.CSSProperties}
              className={`stagger-item ${inView ? "reveal--visible" : ""} group bg-elevated rounded-xl overflow-hidden border border-border card-hover text-left w-full`}
            >
              <div className="relative aspect-video bg-muted overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
                  alt=""
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all shadow-lg backdrop-blur-sm">
                    <Play className="text-primary-foreground ml-0.5" size={18} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full inline-block mb-1.5">{video.date}</span>
                  <h3 className="text-base font-bold text-white">{video.title}</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{video.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          ref={modalRef}
          tabIndex={-1}
          className="fixed inset-0 z-modal bg-black/90 flex items-center justify-center p-4 lightbox-enter"
          onClick={close}
          onKeyDown={focusTrap}
        >
          <button
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-xl flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all focus-ring z-10"
            onClick={close}
            aria-label="Fermer"
          >
            <X size={22} />
          </button>
          <div className="w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="Lecteur vidéo"
              className="w-full h-full rounded-xl shadow-2xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoPortfolio;
