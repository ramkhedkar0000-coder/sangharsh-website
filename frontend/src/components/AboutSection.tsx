import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Award, Zap } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: 'Strategic Design',
      description: 'Every design is crafted with purpose, ensuring maximum impact for your brand.'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your vision is our priority. We work closely with you throughout the process.'
    },
    {
      icon: Award,
      title: 'Award-Winning',
      description: 'Recognized for excellence in design and client satisfaction across industries.'
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality or creativity.'
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-6">
              About Sangharsh Graphics
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Led by a passionate designer and professor, we bring academic excellence and real-world experience to every project.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            {/* Content */}
            <div className="space-y-6 animate-fadeInUp">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                Transforming Ideas into Visual Masterpieces
              </h3>
              
              <p className="text-md sm:text-lg text-muted-foreground leading-relaxed">
                With over a decade of experience in graphic design and education, Sangharsh Graphics combines 
                academic rigor with creative innovation. Our mission is to deliver impactful designs that not 
                only look stunning but also drive real business results.
              </p>

              <p className="text-md sm:text-lg text-muted-foreground leading-relaxed">
                From small startups to established enterprises, political campaigns to personal branding, 
                we've helped hundreds of clients across diverse industries establish their visual identity 
                and communicate their message effectively.
              </p>

              <div className="bg-gradient-primary p-6 rounded-lg text-white shadow-lg">
                <blockquote className="text-lg italic">
                  "Design is not just what it looks like and feels like. Design is how it works. 
                  Every pixel, every color, every element serves a purpose."
                </blockquote>
                <cite className="block mt-4 font-semibold">- Sangharsh, Founder & Creative Director</cite>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="relative animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-card rounded-2xl p-6 sm:p-8 shadow-elegant hover-lift transition-transform duration-300">
                <div className="aspect-square bg-gradient-primary rounded-xl mb-6 flex items-center justify-center">
                  <div className="text-6xl sm:text-7xl text-white">👨‍🎨</div>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-foreground mb-2">Sangharsh</h4>
                  <p className="text-muted-foreground mb-4">Creative Director</p>
                  <div className="flex flex-wrap justify-center space-x-2 text-sm text-muted-foreground">
                    <span>Graphics Designer</span>
                    <span className="hidden sm:inline">•</span>
                    <span>10+ Years</span>
                    <span className="hidden sm:inline">•</span>
                    <span>500+ Projects</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card border-0 shadow-card hover:shadow-elegant hover:-translate-y-2 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                    <feature.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
