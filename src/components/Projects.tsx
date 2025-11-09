import { ExternalLink, Github, Brain, Shield, Eye, Home, Play } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { useState } from 'react';

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <>
      {/* Scrollable gallery */}
      <div className="mt-3 flex overflow-x-auto snap-x snap-mandatory space-x-3 rounded-xl p-2 hide-scrollbar">
        {images.map((src, index) => (
          <div key={index} className="flex-shrink-0 snap-center">
            <img
              src={src}
              alt={`${title} image ${index + 1}`}
              className="h-40 w-auto rounded-xl shadow-custom-soft cursor-pointer object-cover transition-transform duration-300 hover:scale-105"
              onClick={() => setSelectedIndex(index)}
            />
          </div>
        ))}
      </div>

      {/* Modal for enlarged image with navigation */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="relative max-h-[90vh] max-w-[90vw] flex items-center">
            {/* Previous button */}
            {images.length > 1 && (
              <button
                className="absolute left-4 bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg text-xl font-bold z-10 transition-all duration-200 -translate-x-12 md:-translate-x-16"
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
              >
                ‹
              </button>
            )}

            {/* Main image */}
            <img
              src={images[selectedIndex]}
              alt="Enlarged image"
              className="max-h-[85vh] max-w-full rounded-xl shadow-2xl object-contain mx-auto"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next button */}
            {images.length > 1 && (
              <button
                className="absolute right-4 bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg text-xl font-bold z-10 transition-all duration-200 translate-x-12 md:translate-x-16"
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
              >
                ›
              </button>
            )}

            {/* Close button */}
            <button
              className="absolute -top-4 -right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg text-xl font-bold hover:bg-gray-100 transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(null);
              }}
            >
              ×
            </button>

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {selectedIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      )}

      {/* Scrollbar hiding styles */}
     
    </>
  );
}
/*{
    titleKey: 'project1Title' as const,
    descriptionKey: 'project1Description' as const,
    categoryKey: 'project1Category' as const,
    icon: Brain,
    technologies: ['Python', 'TF-IDF', 'Machine Learning', 'Data Analysis'],
    color: 'from-accent-purple to-primary',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    githubUrl: 'https://github.com/nadasedki/event-recommendation-app',
    demoUrl: 'https://event-recommendation-app.streamlit.app/'
  }*/
const projectsData = [
  {
    titleKey: 'project1Title' as const,
    descriptionKey: 'project1Description' as const,
    categoryKey: 'project1Category' as const,
    icon: Brain,
    technologies: ['Python', 'TF-IDF', 'Machine Learning', 'Data Analysis'],
    color: 'from-accent-purple to-primary',
    githubUrl: 'https://github.com/nadasedki/event-recommendation-app'
  },
  {
    titleKey: 'project2Title' as const,
    descriptionKey: 'project2Description' as const,
    categoryKey: 'project2Category' as const,
    icon: Shield,
    technologies: ['Python', 'BERT', 'NLP', 'Scikit-learn', 'TensorFlow'],
    color: 'from-primary to-accent-emerald',
    githubUrl: 'https://github.com/nadasedki/email_spam_detection'
  },
  {
    titleKey: 'project3Title' as const,
    descriptionKey: 'project3Description' as const,
    categoryKey: 'project3Category' as const,
    icon: Eye,
    technologies: ['TensorFlow', 'CNN', 'Computer Vision', 'Python'],
    color: 'from-accent-emerald to-accent-orange',
    githubUrl: 'https://github.com/nadasedki/tick-classifier-app'
  },
  {
    titleKey: 'project4Title' as const,
    descriptionKey: 'project4Description' as const,
    categoryKey: 'project4Category' as const,
    icon: Home,
    technologies: ['React', 'Express.js', 'MongoDB', 'Node.js'],
 
    color: 'from-accent-orange to-primary'
  },
  {
    titleKey: 'project5Title' as const,
    descriptionKey: 'project5Description' as const,
    categoryKey: 'project5Category' as const,
    icon: Play,
    technologies: ['Java', 'JavaFX', 'PL/SQL', 'Database Design'],
    color: 'from-primary to-accent-purple',
    githubUrl: 'https://github.com/nadasedki/movie-manager-javafx'
  }
];

export function Projects() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-6">
            {t.featuredProjects.split(' ')[0]}{' '}
            <span className="text-gradient-primary">
              {t.featuredProjects.split(' ').slice(1).join(' ')}
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-emerald rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.projectsSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const IconComponent = project.icon;
            const title = t[project.titleKey];
            const description = t[project.descriptionKey];
            const category = t[project.categoryKey];

            return (
              <Card
                key={project.titleKey}
                className={`hover-lift shadow-custom-soft hover:shadow-custom-strong transition-all duration-500 animate-fade-in-up bg-gradient-to-br from-card to-primary/5`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-r ${project.color} p-3 shadow-custom-glow`}
                    >
                      <IconComponent className="h-full w-full text-white" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {category}
                    </Badge>
                  </div>

                  <CardTitle className="text-xl font-bold">{title}</CardTitle>

                  {/* ✅ Conditional Media Display */}
                  {project.videoUrl ? (
                    <div className="w-full aspect-video rounded-lg overflow-hidden bg-muted/50">
                      <iframe
                        src={project.videoUrl}
                        title={`${title} Demo Video`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div> ) : null}
                  {  project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={title}
                      className="w-full rounded-lg object-cover"
                    />):null}
                 
                  {project.images ? (
                    <ProjectGallery images={project.images} title={title} />
                  ):null}

                  {description && (
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {description}
                    </p>
                  )}

                  <div
                    className="space-y-3 animate-fade-in-up"
                    style={{ animationDelay: `${(index * 0.1) + 0.2}s` }}
                  >
                    {/* ✅ Conditional Buttons */}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-all duration-300 hover:translate-x-1 group"
                      >
                        <Github className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                        <span className="font-medium">{t.viewOnGithub}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-all duration-300 hover:translate-x-1 group"
                      >
                        <Play className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                        <span className="font-medium">{t.viewdemo}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </a>
                    )}

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs hover:bg-primary/20 transition-all duration-200 shadow-custom-soft hover:shadow-custom-strong hover:scale-[1.02]"
                          style={{
                            animationDelay: `${(index * 0.1) + 0.3 + (techIndex * 0.05)}s`
                          }}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
