import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

const videos = [
  {
    title: "Marche pour la paix à Conakry",
    date: "Mars 2025",
    description: "Couverture de la mobilisation citoyenne dans les rues de la capitale.",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "#",
  },
  {
    title: "L'accès à l'eau en zone rurale",
    date: "Janvier 2025",
    description: "Reportage sur les défis quotidiens des communautés isolées.",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "#",
  },
  {
    title: "Les artisans du marché central",
    date: "Novembre 2024",
    description: "Portrait croisé de trois artisans qui font vivre l'économie locale.",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    url: "#",
  },
];

const VideoPortfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="videos" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.2em] mb-3">Portfolio</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Reportages vidéo
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((video, i) => (
            <motion.a
              key={video.title}
              href={video.url}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="group block bg-elevated rounded-lg overflow-hidden border border-border hover:border-primary/40 transition-all"
            >
              <div className="relative aspect-video bg-secondary overflow-hidden">
                <div className="absolute inset-0 bg-background/60 flex items-center justify-center group-hover:bg-background/40 transition-colors">
                  <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                    <Play className="text-primary-foreground ml-1" size={22} />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-body text-primary mb-1">{video.date}</p>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{video.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{video.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoPortfolio;
