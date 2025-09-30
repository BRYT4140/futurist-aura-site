import { Gem, Box, FolderOpen, Building, Clock, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Gem,
    title: "Secure Storage for Valuables",
    description: "Premium storage for jewelry, art, documents, and collectibles with maximum security.",
  },
  {
    icon: Box,
    title: "Safe Deposit Boxes",
    description: "Various sizes available to suit your specific storage needs.",
  },
  {
    icon: FolderOpen,
    title: "Asset Management",
    description: "Complete inventory services to track and manage your valuable assets.",
  },
  {
    icon: Building,
    title: "Business Solutions",
    description: "Customized storage solutions designed specifically for businesses.",
  },
  {
    icon: Clock,
    title: "Convenient Access",
    description: "Flexible access hours to retrieve your items whenever you need them.",
  },
  {
    icon: Wrench,
    title: "Customized Solutions",
    description: "Tailored storage options for individuals with unique requirements.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Comprehensive Vault Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Top-notch vault services designed to keep your treasures secure and accessible
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_hsl(195_100%_50%/0.2)] animate-fade-in bg-card/80 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4 group-hover:animate-glow transition-all">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
