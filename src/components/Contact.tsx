import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export function Contact() {
  const { language } = useLanguage();
  const t = translations[language];

  const contactInfo = [
    {
      icon: Mail,
      label: t.emailLabel,
      value: 'sedki.nada@gmail.com',
      href: 'mailto:sedki.nada@gmail.com',
      color: 'from-primary to-accent-emerald'
    },
    {
      icon: Phone,
      label: t.phoneLabel,
      value: '+216 93082905',
      href: 'tel:+21693082905',
      color: 'from-accent-emerald to-accent-purple'
    },
    {
      icon: MapPin,
      label: t.locationLabel,
      value: t.location,
      href: '#',
      color: 'from-accent-purple to-accent-orange'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/nadasedki',
      color: 'hover:text-foreground'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nada-sedki-311565301/',
      color: 'hover:text-primary'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-6">
            {t.contactTitle}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-emerald rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.contactDescription}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="animate-fade-in-up">
              <Card className="shadow-custom-medium bg-gradient-to-br from-card to-primary/5 h-full">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold mb-4">
                    {t.contactInfoTitle}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    {t.contactInfoDescription}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((contact, index) => {
                    const IconComponent = contact.icon;
                    return (
                      <div key={contact.label} className="flex items-center gap-4 group">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${contact.color} p-4 shadow-custom-soft group-hover:shadow-custom-glow transition-all duration-300 group-hover:scale-110`}>
                          <IconComponent className="h-full w-full text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {contact.label}
                          </p>
                          <a 
                            href={contact.href}
                            className="text-lg font-semibold text-foreground hover:text-primary transition-colors duration-200"
                          >
                            {contact.value}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>

            {/* Social Links & Professional Networks */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Card className="shadow-custom-medium bg-gradient-to-br from-card to-primary/5 h-full">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold mb-4">
                    {t.connectTitle}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    {t.connectDescription}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg text-foreground mb-4">
                      {t.professionalNetworks}
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {socialLinks.map((social) => {
                        const IconComponent = social.icon;
                        return (
                          <a
                            key={social.label}
                            href={social.href}
                            className="flex items-center gap-3 p-4 rounded-lg bg-muted hover:bg-primary/10 transition-all duration-300 hover:scale-105 shadow-custom-soft hover:shadow-custom-medium group"
                            aria-label={social.label}
                          >
                            <IconComponent className={`h-6 w-6 text-muted-foreground ${social.color} transition-colors duration-200`} />
                            <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                              {social.label}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-border">
                    <h4 className="font-semibold text-lg text-foreground mb-3">
                      {t.quickResponse}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t.quickResponseText}
                    </p>
                  </div>

                  <div className="pt-4">
                    <div className="p-4 bg-gradient-to-r from-primary/10 to-accent-emerald/10 rounded-lg border border-primary/20">
                      <p className="text-sm font-medium text-foreground mb-1">
                        {t.availableFor}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {t.opportunityAreas}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}