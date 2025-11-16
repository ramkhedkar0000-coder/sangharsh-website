import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  MessageCircle,
  Clock,
  Send
} from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 98765 43210',
      description: 'Mon-Sat, 9AM-8PM',
      action: 'tel:+919876543210'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+91 98765 43210',
      description: 'Quick response guaranteed',
      action: 'https://wa.me/919876543210'
    },
    {
      icon: Mail,
      title: 'Email Us',
      value: 'hello@sangharshgraphics.com',
      description: 'We reply within 2 hours',
      action: 'mailto:hello@sangharshgraphics.com'
    },
    {
      icon: Instagram,
      title: 'Instagram',
      value: '@sangharsh_graphics',
      description: 'Follow for daily inspiration',
      action: 'https://instagram.com/sangharsh_graphics'
    }
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-6">
              Let's Create Together
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to bring your vision to life? Get in touch and let's start your next creative project.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form */}
            <Card className="lg:col-span-3 bg-gradient-card border-0 shadow-elegant animate-fadeInUp">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" placeholder="Sangharsh Graphics" value={formData.name} onChange={handleChange} required className="bg-input" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required className="bg-input" />
                    </div>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input id="phone" name="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} className="bg-input" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service">Service of Interest</Label>
                      <Input id="service" name="service" placeholder="Logo Design, Branding" value={formData.service} onChange={handleChange} className="bg-input" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Project Details</Label>
                    <Textarea id="message" name="message" placeholder="Tell us about your project, goals, and requirements..." rows={5} value={formData.message} onChange={handleChange} required className="bg-input" />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full bg-gradient-primary shadow-glow transition-transform duration-300 hover:scale-105">
                    <Send className="w-5 h-5 mr-2" />
                    Submit Project Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              {contactMethods.map((method, index) => (
                <a href={method.action} target="_blank" rel="noopener noreferrer" key={index} className="block group">
                  <Card className="bg-gradient-card border-0 shadow-card transition-all duration-300 hover:shadow-elegant hover:-translate-y-1">
                    <CardContent className="p-5">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <method.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{method.title}</h3>
                          <p className="text-primary font-medium">{method.value}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}

              <Card className="bg-gradient-card border-0 shadow-card">
                <CardContent className="p-5">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Business Hours</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Saturday</span>
                      <span className="text-foreground font-medium">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="text-foreground font-medium">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Emergency</span>
                      <span className="text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">24/7 Support</span>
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
};

export default ContactSection;