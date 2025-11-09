import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="max-w-md mx-4 p-8 text-center shadow-custom-strong bg-gradient-to-br from-card to-primary/5">
        <div className="animate-bounce-in">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-accent-emerald p-6 mx-auto mb-6 shadow-custom-glow">
            <div className="text-6xl font-bold text-white">404</div>
          </div>
          
          <h1 className="text-3xl font-bold mb-4 text-foreground">
            Page Not Found
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back to exploring Nada's portfolio!
          </p>
          
          <Button 
            asChild 
            className="bg-gradient-to-r from-primary to-accent-emerald hover:from-primary-dark hover:to-accent-emerald shadow-custom-medium hover:shadow-custom-strong transition-all duration-300"
          >
            <a href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </a>
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;
