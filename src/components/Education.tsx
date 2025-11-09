import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export function Education() {
  const { language } = useLanguage();
  const t = translations[language];

  const education = [
    {
      degree: t.engineeringDegree,
      institution: t.engineeringInstitution,
      period: '2023 - 2026',
      status: t.inProgress,
      description: t.engineeringDescription,
      highlights: [
        t.engineeringHighlight1,
        t.engineeringHighlight2,
        t.engineeringHighlight3,
        t.engineeringHighlight4
      ],
      color: 'from-primary to-accent-emerald'
    },
    {
      degree: t.prepDegree,
      institution: t.prepInstitution,
      period: '2021 - 2023',
      status: t.completed,
      description: t.prepDescription,
      highlights: [
        t.prepHighlight1,
        t.prepHighlight2,
        t.prepHighlight3,
        t.prepHighlight4
      ],
      color: 'from-accent-emerald to-accent-purple'
    },
    {
      degree: t.bacDegree,
      institution: t.bacInstitution,
      period: '2020 - 2021',
      status: t.completed,
      description: t.bacDescription,
      highlights: [
        t.bacHighlight1,
        t.bacHighlight2,
        t.bacHighlight3,
        t.bacHighlight4
      ],
      color: 'from-accent-purple to-accent-orange'
    }
  ];

  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-6">
            {t.educationTitle}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-emerald rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.educationDescription}
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <Card 
              key={index} 
              className={`hover-lift shadow-custom-soft hover:shadow-custom-strong transition-all duration-500 animate-slide-in-right bg-gradient-to-br from-card to-primary/5`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4 mb-4 lg:mb-0">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${edu.color} p-3 shadow-custom-glow flex-shrink-0`}>
                      <GraduationCap className="h-full w-full text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold mb-2">
                        {edu.degree}
                      </CardTitle>
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="h-5 w-5 text-primary" />
                        <span className="text-lg font-semibold text-foreground">
                          {edu.institution}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{edu.period}</span>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      edu.status === t.inProgress 
                        ? 'bg-accent-emerald/20 text-accent-emerald' 
                        : 'bg-primary/20 text-primary'
                    }`}>
                      {edu.status}
                    </div>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-base leading-relaxed">
                  {edu.description}
                </p>
              </CardHeader>
              
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-3">
                  {edu.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${edu.color} flex-shrink-0`}></div>
                      <p className="text-foreground text-sm">{highlight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}