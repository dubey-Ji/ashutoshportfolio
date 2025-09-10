import { Download, MapPin, Mail, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/Layout/Section';
import { CustomBadge } from '@/components/ui/badge-custom';
import profileData from '@/data/profile.json';

export const About = () => {
  return (
    <Section id="about" title="About Me" subtitle="Get to know me">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Profile Image */}
        <div className="relative">
          <div className="relative w-full max-w-md mx-auto">
            <div className="aspect-square rounded-2xl bg-gradient-card p-8 shadow-elegant">
              <div className="w-full h-full rounded-xl bg-muted flex items-center justify-center text-6xl font-bold text-muted-foreground">
                {profileData.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 portfolio-gradient rounded-full opacity-20 blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-xl" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {profileData.title}
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {profileData.bio}
            </p>
          </div>

          {/* Contact Info */}
          <Card className="portfolio-card">
            <CardContent className="p-6">
              <h4 className="font-semibold text-foreground mb-4">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{profileData.location}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href={`mailto:${profileData.email}`} className="hover:text-primary transition-colors">
                    {profileData.email}
                  </a>
                </div>
                {profileData.phone && (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{profileData.phone}</span>
                  </div>
                )}
                {profileData.website && (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Globe className="h-4 w-4 text-primary" />
                    <a href={profileData.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      {profileData.website.replace('https://', '')}
                    </a>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Key Highlights */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Key Highlights</h4>
            <div className="grid gap-3">
              {profileData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">{highlight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Download Resume */}
          <Button size="lg" asChild className="w-full sm:w-auto">
            <a href={profileData.resumeUrl} download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
};