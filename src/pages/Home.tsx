import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/Layout/Section';
import profileData from '@/data/profile.json';

export const Home = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section id="home" fullHeight className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-subtle opacity-50" />
      <div className="absolute top-20 right-20 w-72 h-72 portfolio-gradient rounded-full opacity-10 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Hero Content */}
        <div className="animate-fade-in-up">
          <p className="text-primary font-medium text-lg mb-4">
            Hello, I'm
          </p>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
            <span className="portfolio-gradient bg-clip-text text-transparent">
              {profileData.name}
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light mb-8">
            {profileData.title}
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            {profileData.tagline}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up">
          <Button
            size="lg"
            onClick={() => scrollToSection('projects')}
            className="group px-8 py-3 text-base font-medium"
          >
            View My Work
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            asChild
            className="px-8 py-3 text-base font-medium border-2"
          >
            <a href={profileData.resumeUrl} download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 animate-fade-in-up">
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="w-12 h-12 hover:scale-110 transition-all duration-300"
          >
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="w-12 h-12 hover:scale-110 transition-all duration-300"
          >
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            asChild
            className="w-12 h-12 hover:scale-110 transition-all duration-300"
          >
            <a
              href={profileData.socials.email}
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </Section>
  );
};