import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Layers } from 'lucide-react';

const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'branding', label: 'Branding' },
    { id: 'print', label: 'Print Design' },
    { id: 'digital', label: 'Digital Media' },
    { id: 'packaging', label: 'Packaging' },
    { id: 'political', label: 'Political' }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: 'Modern Business Cards',
      category: 'branding',
      description: 'Premium business card designs with embossed details',
      image: '🎨',
      tags: ['Business Cards', 'Branding', 'Print']
    },
    {
      id: 2,
      title: 'Corporate Letterheads',
      category: 'print',
      description: 'Professional letterhead designs for various industries',
      image: '📄',
      tags: ['Letterhead', 'Corporate', 'Print']
    },
    {
      id: 3,
      title: 'Social Media Graphics',
      category: 'digital',
      description: 'Engaging social media posts and story designs',
      image: '📱',
      tags: ['Social Media', 'Digital', 'Marketing']
    },
    {
      id: 4,
      title: 'Political Campaign Banners',
      category: 'political',
      description: 'Large format political banners and flex designs',
      image: '🗳️',
      tags: ['Political', 'Banners', 'Campaigns']
    },
    {
      id: 5,
      title: 'Custom Logo Designs',
      category: 'branding',
      description: 'Unique logo designs for startups and enterprises',
      image: '🎯',
      tags: ['Logo', 'Branding', 'Identity']
    },
    {
      id: 6,
      title: 'Product Packaging',
      category: 'packaging',
      description: 'Eye-catching packaging designs that sell',
      image: '📦',
      tags: ['Packaging', 'Product', 'Retail']
    },
    {
      id: 7,
      title: 'Bill Book Designs',
      category: 'print',
      description: 'Professional invoice and bill book layouts',
      image: '🧾',
      tags: ['Bill Books', 'Business', 'Print']
    },
    {
      id: 8,
      title: 'Flex Printing Projects',
      category: 'print',
      description: 'Large format flex and vinyl printing designs',
      image: '🖨️',
      tags: ['Flex Print', 'Large Format', 'Outdoor']
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-6">
              Our Creative Portfolio
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our diverse range of design work across multiple industries and mediums.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="relative mb-12 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="md:flex md:flex-wrap md:justify-center md:gap-3">
              <div className="flex gap-3 pb-4 md:pb-0 overflow-x-auto no-scrollbar">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeFilter === category.id ? 'default' : 'outline'}
                    onClick={() => setActiveFilter(category.id)}
                    className={`shrink-0 transition-all duration-300 ${activeFilter === category.id ? 'bg-gradient-primary shadow-glow' : 'hover:bg-muted/50'}`}
                  >
                    <Layers className="w-4 h-4 mr-2" />
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-16">
            {filteredItems.map((item, index) => (
              <Card 
                key={item.id} 
                className="group bg-gradient-card border-0 shadow-card overflow-hidden transform transition-all duration-300 hover:shadow-elegant hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-primary flex items-center justify-center text-6xl relative overflow-hidden">
                    <span className="group-hover:scale-110 transition-transform duration-300 ease-in-out">
                      {item.image}
                    </span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="sm" variant="secondary" className="shadow-lg pointer-events-none">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project
                      </Button>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs font-medium">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
