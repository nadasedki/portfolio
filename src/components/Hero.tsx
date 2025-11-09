import { ArrowDown, Download, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { useState, useEffect } from 'react';

export function Hero() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const [displayedName, setDisplayedName] = useState('');
  const fullName = 'Nada Sedki';
  
  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    
    const typeWriter = () => {
      if (!isDeleting && currentIndex < fullName.length) {
        setDisplayedName(fullName.slice(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeWriter, 150);
      } else if (!isDeleting && currentIndex === fullName.length) {
        setTimeout(() => {
          isDeleting = true;
          typeWriter();
        }, 2000);
      } else if (isDeleting && currentIndex > 0) {
        setDisplayedName(fullName.slice(0, currentIndex - 1));
        currentIndex--;
        setTimeout(typeWriter, 100);
      } else if (isDeleting && currentIndex === 0) {
        isDeleting = false;
        setTimeout(typeWriter, 500);
      }
    };
    
    const timer = setTimeout(typeWriter, 500);
    return () => clearTimeout(timer);
  }, []);
  
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient opacity-15"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Content */}
          <div className="animate-fade-in-up">
            <div className="mb-8">
              <h1 className="text-6xl lg:text-8xl font-bold mb-6">
                <span className="text-gradient-primary">
                  {displayedName}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-primary to-accent-purple rounded-full mx-auto mb-8"></div>
            </div>
            
            <div className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
              <h2 className="text-3xl font-semibold text-foreground mb-6">
                {t.title}
              </h2>
              <p className="text-lg">
                {t.description}
              </p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{t.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+216 93082905</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>sedki.nada@gmail.com</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-6 mb-16"><a href={t.cvFile} download>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent-purple hover:from-primary-dark hover:to-accent-purple shadow-custom-medium hover:shadow-custom-strong transition-all duration-300 px-8 py-4 text-lg"
              >
                <Download className="mr-2 h-5 w-5" />
                {t.downloadCV}
              </Button></a>
              <Button 
                variant="outline" 
                size="lg"
                onClick={scrollToAbout}
                className="shadow-custom-soft hover:shadow-custom-medium transition-all duration-300 px-8 py-4 text-lg"
              >
                {t.learnMore}
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-primary" />
        </div>
      </div>
    </section>
  );
}