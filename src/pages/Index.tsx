import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

const Index = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navigation />
        
        <main>
          <Hero />
          
          <section id="about" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center animate-fade-in-up">
                <h2 className="text-4xl font-bold mb-6">
                  {t.aboutTitle}
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-emerald rounded-full mx-auto mb-8"></div>
                <div className="max-w-4xl mx-auto">
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                    {t.aboutDescription1}
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {t.aboutDescription2}
                  </p>
                </div>
              </div>
            </div>
          </section>
          
          <Experience />
          <Education />
          <Projects />
          <Skills />
         
          <Contact />
        </main>
        
        <footer className="bg-card border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-muted-foreground">
                {t.footerText}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
