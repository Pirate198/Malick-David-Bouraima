import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center px-6">
        <h1 className="text-7xl md:text-8xl font-bold text-foreground mb-4 tracking-tight">404</h1>
        <p className="text-lg text-muted-foreground mb-8">Page introuvable</p>
        <a
          href="/"
          className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition-all focus-ring"
        >
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFound;
