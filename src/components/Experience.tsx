import { Calendar, MapPin, Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { useState, useEffect, useRef } from 'react';

export function Experience() {
  const { language } = useLanguage();
  const t = translations[language];
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => new Set([...prev, index]));
          } else {
            setVisibleCards(prev => {
              const newSet = new Set([...prev]);
              newSet.delete(index);
              return newSet;
            });
          }
        },
        { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
      );
      
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  const experiences = [
  {
  title: t.ideaLabTitle,
  company: t.ideaLabCompany,
  location: t.ideaLabLocation,
  period: t.ideaLabPeriod,
  type: t.ideaLabType,
  description: t.ideaLabDescription,
  achievements: [
    t.ideaLabAchievement1,
    t.ideaLabAchievement2,
    t.ideaLabAchievement3
  ],
  color: 'from-accent-blue to-primary'
}

,
  {
      title: t.aiInternTitle,
      company: t.aiInternCompany,
      location: t.aiInternLocation,
  period: t.aiInternPeriod,
      type: 'Internship',
      description: t.aiInternDescription,
      achievements: [
        t.aiInternAchievement1,
        t.aiInternAchievement2,
        t.aiInternAchievement3
      ],
      color: 'from-accent-purple to-primary'
    },
    {
      title: t.biInternTitle,
      company: t.biInternCompany,
      location: t.ideaLabLocation,
  period: t.biInternPeriod,
      type: 'Internship',
      description: t.biInternDescription,
      achievements: [
        t.biInternAchievement1,
        t.biInternAchievement2,
        t.biInternAchievement3,
        t.biInternAchievement4
      ],
      color: 'from-primary to-accent-emerald'
    },
    {
      title: t.sqlInternTitle,
      company: t.sqlInternCompany,
      location: t.sqlInternLocation,
  period: t.sqlInternPeriod,
      type: 'Internship',
      description: t.sqlInternDescription,
      achievements: [
        t.sqlInternAchievement1,
        t.sqlInternAchievement2,
        t.sqlInternAchievement3,
        t.sqlInternAchievement4
      ],
      color: 'from-accent-emerald to-accent-orange'
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-6">
            {t.experienceTitle}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-emerald rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.experienceDescription}
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 md:-ml-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent-emerald to-accent-orange"></div>
          
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              ref={el => cardRefs.current[index] = el}
              className={`relative flex items-center mb-16 transition-all duration-700 transform ${
                visibleCards.has(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              } ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              style={{ 
                transitionDelay: visibleCards.has(index) ? `${index * 0.2}s` : '0s' 
              }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-6 md:left-1/2 md:-ml-3 w-6 h-6 rounded-full border-4 border-background shadow-lg bg-gradient-to-r from-primary to-accent-emerald z-10"></div>
              
              {/* Content */}
              <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'
              }`}>
                <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-card/90">
                  {/* Date Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4 bg-gradient-to-r ${exp.color} text-primary-foreground`}>
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                  </div>
                  
                  {/* Title and Company */}
                  <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Building className="h-5 w-5 text-primary" />
                    <span className="text-lg font-semibold text-foreground">
                      {exp.company}
                    </span>
                  </div>
                  
                  {/* Location */}
                  <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{exp.location}</span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  
                  {/* Achievements */}
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${exp.color} mt-2 flex-shrink-0`}></div>
                        <p className="text-foreground text-sm">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Spacer for alternating layout */}
              <div className="hidden md:block w-5/12"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}