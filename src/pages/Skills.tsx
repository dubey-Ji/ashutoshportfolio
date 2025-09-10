import { 
  Code, Server, Database, Globe, Package, Cloud, 
  CheckCircle, GitBranch, Zap, Triangle, Palette, 
  Layout, Layers, Link, Share2, UploadCloud, Box 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from '@/components/Layout/Section';
import { CustomBadge } from '@/components/ui/badge-custom';
import skillsData from '@/data/skills.json';

const iconMap: Record<string, any> = {
  react: Code,
  code: Code,
  triangle: Triangle,
  palette: Palette,
  zap: Zap,
  layout: Layout,
  server: Server,
  globe: Globe,
  database: Database,
  layers: Layers,
  link: Link,
  'share-2': Share2,
  'git-branch': GitBranch,
  package: Package,
  cloud: Cloud,
  'upload-cloud': UploadCloud,
  'check-circle': CheckCircle,
  box: Box
};

const levelColors = {
  beginner: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
  intermediate: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
  advanced: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
  expert: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
};

const getLevelWidth = (level: string) => {
  switch (level) {
    case 'beginner': return 'w-1/4';
    case 'intermediate': return 'w-2/4';
    case 'advanced': return 'w-3/4';
    case 'expert': return 'w-full';
    default: return 'w-1/2';
  }
};

export const Skills = () => {
  return (
    <Section id="skills" title="Skills & Technologies" subtitle="What I work with">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsData.categories.map((category, categoryIndex) => (
          <Card key={category.name} className="portfolio-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                {category.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {category.skills.map((skill, skillIndex) => {
                const IconComponent = iconMap[skill.icon] || Code;
                
                return (
                  <div 
                    key={skill.name} 
                    className="group"
                    style={{ 
                      animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s` 
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-4 w-4 text-primary" />
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CustomBadge 
                          size="sm"
                          className={levelColors[skill.level]}
                        >
                          {skill.level}
                        </CustomBadge>
                        <span className="text-xs text-muted-foreground">
                          {skill.years}y
                        </span>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full portfolio-gradient rounded-full transition-all duration-1000 ease-out ${getLevelWidth(skill.level)}`}
                        style={{ 
                          animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` 
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Skills Summary */}
      <div className="mt-16 text-center">
        <Card className="portfolio-card max-w-4xl mx-auto">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Technology Philosophy
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I believe in choosing the right tool for the job. While I have deep expertise in 
              React and Node.js, I'm always learning and adapting to new technologies. 
              My focus is on writing clean, maintainable code that delivers real value to users 
              and businesses.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <CustomBadge variant="tech">Always Learning</CustomBadge>
              <CustomBadge variant="tech">Performance Focused</CustomBadge>
              <CustomBadge variant="tech">User-Centric</CustomBadge>
              <CustomBadge variant="tech">Clean Code</CustomBadge>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};