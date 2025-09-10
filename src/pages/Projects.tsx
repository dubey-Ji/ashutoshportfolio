import { useState } from 'react';
import { ExternalLink, Github, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Section } from '@/components/Layout/Section';
import { CustomBadge } from '@/components/ui/badge-custom';
import projectsData from '@/data/projects.json';

// Import project images
// import ecommerceImg from '@/assets/projects/ecommerce.jpg';
// import taskappImg from '@/assets/projects/taskapp.jpg';
// import weatherImg from '@/assets/projects/weather.jpg';
// import cmsImg from '@/assets/projects/cms.jpg';
// import chatbotImg from '@/assets/projects/chatbot.jpg';

// Image mapping
// const imageMap: Record<string, string> = {
//   'src/assets/projects/ecommerce.jpg': ecommerceImg,
//   'src/assets/projects/taskapp.jpg': taskappImg,
//   'src/assets/projects/weather.jpg': weatherImg,
//   'src/assets/projects/cms.jpg': cmsImg,
//   'src/assets/projects/chatbot.jpg': chatbotImg,
// };

export const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState<string[]>([]);

  // Get unique categories and technologies
  const categories = ['All', ...new Set(projectsData.map(project => project.category))];
  const allTech = [...new Set(projectsData.flatMap(project => project.tech))];

  // Filter projects
  const filteredProjects = projectsData.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesTech = selectedTech.length === 0 || 
                       selectedTech.some(tech => project.tech.includes(tech));
    
    return matchesSearch && matchesCategory && matchesTech;
  });

  const toggleTech = (tech: string) => {
    setSelectedTech(prev => 
      prev.includes(tech) 
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedTech([]);
  };

  return (
    <Section id="projects" title="Featured Projects" subtitle="Things I've built">
      {/* Filters */}
      <div className="mb-12 space-y-6">
        {/* Search */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(category => (
            <CustomBadge
              key={category}
              variant={selectedCategory === category ? 'tech' : 'default'}
              onClick={() => setSelectedCategory(category)}
              className="cursor-pointer"
            >
              {category}
            </CustomBadge>
          ))}
        </div>

        {/* Technology Filter */}
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filter by technology:</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {allTech.map(tech => (
              <CustomBadge
                key={tech}
                variant={selectedTech.includes(tech) ? 'tech' : 'default'}
                onClick={() => toggleTech(tech)}
                className="cursor-pointer"
                size="sm"
              >
                {tech}
              </CustomBadge>
            ))}
          </div>
        </div>

        {/* Reset Filters */}
        {(searchTerm || selectedCategory !== 'All' || selectedTech.length > 0) && (
          <div className="text-center">
            <Button variant="outline" onClick={resetFilters} size="sm">
              Reset Filters
            </Button>
          </div>
        )}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <Card key={project.id} className="portfolio-card group">
            <CardHeader className="p-0">
              <div className="aspect-video bg-gradient-card rounded-t-lg overflow-hidden">
                <img
                  // src={imageMap[project.image] || project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </CardHeader>
            
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                {project.featured && (
                  <CustomBadge variant="status" size="sm">
                    Featured
                  </CustomBadge>
                )}
              </div>
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 4).map(tech => (
                  <CustomBadge key={tech} size="sm">
                    {tech}
                  </CustomBadge>
                ))}
                {project.tech.length > 4 && (
                  <CustomBadge size="sm" variant="default">
                    +{project.tech.length - 4}
                  </CustomBadge>
                )}
              </div>
            </CardContent>
            
            <CardFooter className="p-6 pt-0 flex gap-3">
              {project.links.demo && (
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-3 w-3" />
                    Demo
                  </a>
                </Button>
              )}
              {project.links.github && (
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-3 w-3" />
                    Code
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground mb-4">No projects found</p>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}
    </Section>
  );
};