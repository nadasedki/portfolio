import { Brain, Code, Database, Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export function Skills() {
  const { language } = useLanguage();
  const t = translations[language];

  const skillCategories = [
    {
      title: t.aiMlTitle,
      icon: Brain,
      skills: [
        'Pandas', 'Scikit-learn', 'NumPy', 'Matplotlib/Seaborn', 
        'NLP', 'NLTK', 'TensorFlow', 'HuggingFace Transformers', 
        'Computer Vision', 'CNN'
      ],
      color: 'from-accent-purple to-primary'
    },
    {
      title: t.developmentTitle,
      icon: Code,
      skills: [
        'Python', 'Flask', 'Java', 'Spring Boot', 
        'Express.js', 'TypeScript', 'JavaFX', 'React'
      ],
      color: 'from-primary to-accent-emerald'
    },
    {
      title: t.databasesTitle,
      icon: Database,
      skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'PL/SQL'],
      color: 'from-accent-emerald to-accent-orange'
    },
    {
      title: t.toolsTitle,
      icon: Wrench,
      skills: [
        'Git', 'Docker', 'Pentaho PDI', 'OLAP', 'Power BI'
      ],
      color: 'from-accent-orange to-primary'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-6">
            {t.skillsTitle}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-emerald rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.skillsDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.title} 
                className={`hover-lift shadow-custom-soft hover:shadow-custom-strong transition-all duration-500 animate-fade-in-up bg-gradient-to-br from-card to-primary/5`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${category.color} p-4 mx-auto mb-4 shadow-custom-glow`}>
                    <IconComponent className="h-full w-full text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="text-xs hover:bg-primary/20 transition-all duration-200 shadow-custom-soft hover:shadow-custom-strong hover:scale-[1.02]"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}