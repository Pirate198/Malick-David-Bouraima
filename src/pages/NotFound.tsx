import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center px-6 max-w-md">
        <p className="text-sm font-semibold text-primary mb-4">404</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
          Page introuvable
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 transition-all focus-ring"
        >
          <ArrowLeft size={16} />
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFound;
