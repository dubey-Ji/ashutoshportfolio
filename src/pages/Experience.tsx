import { Calendar, MapPin, Building, GraduationCap, Briefcase } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/Layout/Section';
import { CustomBadge } from '@/components/ui/badge-custom';
import timelineData from '@/data/timeline.json';

export const Experience = () => {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getTypeIcon = (type: string) => {
    return type === 'education' ? GraduationCap : Briefcase;
  };

  const getTypeColor = (type: string) => {
    return type === 'education' ? 'text-blue-500' : 'text-primary';
  };

  return (
    <Section id="experience" title="Experience & Education" subtitle="My journey so far">
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-8">
            {timelineData.map((item, index) => {
              const TypeIcon = getTypeIcon(item.type);
              
              return (
                <div 
                  key={item.id} 
                  className="relative flex gap-8 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full bg-background border-4 border-border flex items-center justify-center ${getTypeColor(item.type)}`}>
                      <TypeIcon className="h-6 w-6" />
                    </div>
                    {item.current && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full animate-pulse" />
                    )}
                  </div>

                  {/* Content */}
                  <Card className="portfolio-card flex-1">
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-1">
                            {item.title}
                          </h3>
                          <div className="flex items-center gap-2 text-muted-foreground mb-2">
                            <Building className="h-4 w-4" />
                            <span className="font-medium">{item.organization}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {formatDate(item.startDate)} - {formatDate(item.endDate)}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          <CustomBadge 
                            variant={item.type === 'education' ? 'default' : 'tech'}
                            size="sm"
                          >
                            {item.type === 'education' ? 'Education' : 'Work'}
                          </CustomBadge>
                          {item.current && (
                            <CustomBadge variant="status" size="sm">
                              Current
                            </CustomBadge>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Achievements */}
                      {item.achievements && item.achievements.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-medium text-foreground mb-3">Key Achievements:</h4>
                          <ul className="space-y-2">
                            {item.achievements.map((achievement, achievementIndex) => (
                              <li key={achievementIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground leading-relaxed">
                                  {achievement}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technologies */}
                      {item.technologies && item.technologies.length > 0 && (
                        <div>
                          <h4 className="font-medium text-foreground mb-3">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.map((tech) => (
                              <CustomBadge key={tech} size="sm">
                                {tech}
                              </CustomBadge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="mt-16 text-center">
          <Card className="portfolio-card">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Ready for the Next Challenge
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                My journey has been filled with continuous learning and growth. 
                Each role has taught me valuable lessons about building great products, 
                leading teams, and delivering value to users. I'm excited to bring this 
                experience to new challenges and opportunities.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
};