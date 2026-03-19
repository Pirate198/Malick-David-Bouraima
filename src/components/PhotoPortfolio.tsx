import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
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

const PhotoPortfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const navigate = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + photos.length) % photos.length);
  };

  return (
    <section id="photos" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.2em] mb-3">Photojournalisme</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Galerie photo
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              onClick={() => setLightbox(i)}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-colors duration-300 flex items-end">
                <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-display text-sm font-semibold text-foreground">{photo.title}</p>
                  <p className="font-body text-xs text-muted-foreground">{photo.location}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={28} />
            </button>
            <button
              className="absolute left-4 md:left-8 text-foreground hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            >
              <ChevronLeft size={36} />
            </button>
            <button
              className="absolute right-4 md:right-8 text-foreground hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
            >
              <ChevronRight size={36} />
            </button>
            <div className="max-w-4xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].title}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />
              <div className="mt-4 text-center">
                <p className="font-display text-xl font-semibold text-foreground">{photos[lightbox].title}</p>
                <p className="font-body text-sm text-muted-foreground mt-1">{photos[lightbox].caption}</p>
                <p className="font-body text-xs text-dim mt-1">{photos[lightbox].location}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoPortfolio;
