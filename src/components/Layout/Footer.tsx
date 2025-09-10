import { Heart, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profileData from '@/data/profile.json';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      href: profileData.socials.github,
      icon: Github,
    },
    {
      name: 'LinkedIn',
      href: profileData.socials.linkedin,
      icon: Linkedin,
    },
    {
      name: 'Twitter',
      href: profileData.socials.twitter,
      icon: Twitter,
    },
    {
      name: 'Email',
      href: profileData.socials.email,
      icon: Mail,
    },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="portfolio-container">
        <div className="py-8">
          {/* Social Links */}
          <div className="flex justify-center space-x-4 mb-6">
            {socialLinks.map((social) => (
              <Button
                key={social.name}
                variant="ghost"
                size="sm"
                asChild
                className="w-10 h-10 hover:scale-110 transition-transform"
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              </Button>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-1">
              © {currentYear} {profileData.name}. Made with{' '}
              <Heart className="h-4 w-4 text-red-500 fill-current" /> and React.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};