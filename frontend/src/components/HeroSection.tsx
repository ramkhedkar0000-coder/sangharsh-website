import { Button } from '@/components/ui/button';
import { ArrowRight, Brush } from 'lucide-react';

const HeroSection = () => {
  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center parallax-bg"
      style={{ backgroundImage: "url('/src/assets/hero-background.jpg')" }}
    >
      
      <div className="relative z-10 text-center text-foreground px-4 animate-fadeInUp">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gradient mb-6">
          Transforming Ideas into Visuals
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10">
          Sangharsh Graphics is your partner in creating stunning brand identities, impactful marketing materials, and engaging digital experiences.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#portfolio">
            <Button 
              size="lg" 
              className="bg-gradient-primary shadow-glow transition-transform duration-300 hover:scale-105"
            >
              Explore Our Work
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
          <a href="#contact">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-primary/50 backdrop-blur-sm hover:bg-primary/10 transition-colors"
            >
              <Brush className="w-5 h-5 mr-2" />
              Schedule a Free Consultation
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
