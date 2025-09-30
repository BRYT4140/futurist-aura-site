import { Shield, Target, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Shield,
    title: "Security First",
    description: "We prioritize the safety and protection of your valuables above all else.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Every detail matters when it comes to securing your assets.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in vault technology and service.",
  },
  {
    icon: Users,
    title: "Trust",
    description: "Building lasting relationships through transparency and reliability.",
  },
];

const AboutSection = () => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="bg-gradient-primary bg-clip-text text-transparent">Grandsave Security</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Since our founding, we've been dedicated to providing the most secure and technologically 
              advanced vault services in the industry. Our mission is to give you complete peace of mind 
              knowing your most precious assets are protected.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to revolutionize secure storage, Grandsave Security Company 
                  emerged from a simple yet powerful idea: everyone deserves access to world-class 
                  protection for their valuables.
                </p>
                <p>
                  Our founders, with decades of combined experience in security and technology, 
                  recognized the need for a vault service that combines cutting-edge innovation 
                  with personalized care. Today, we serve thousands of clients who trust us with 
                  their most precious possessions.
                </p>
                <p>
                  From family heirlooms to business assets, from rare collectibles to important 
                  documents, we've built our reputation on reliability, security, and exceptional 
                  customer service.
                </p>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <Card className="bg-gradient-card backdrop-blur-sm border-primary/20 shadow-intense">
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                        10K+
                      </div>
                      <div className="text-sm text-muted-foreground">Happy Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                        99.9%
                      </div>
                      <div className="text-sm text-muted-foreground">Security Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                        15+
                      </div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                        24/7
                      </div>
                      <div className="text-sm text-muted-foreground">Monitoring</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:border-primary/50 transition-all duration-300 hover:shadow-glow animate-fade-in-up bg-gradient-card backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-4 rounded-xl bg-gradient-primary mb-4 group-hover:shadow-intense transition-all duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">Cutting-Edge Technology</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Our facilities are equipped with the latest security innovations:
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <Card className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-primary">Biometric Access</h3>
                  <p className="text-sm text-muted-foreground">
                    Multi-factor authentication including fingerprint, iris scan, and facial recognition.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-primary">AI Surveillance</h3>
                  <p className="text-sm text-muted-foreground">
                    Advanced AI-powered monitoring systems that detect and respond to threats instantly.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-primary">Climate Control</h3>
                  <p className="text-sm text-muted-foreground">
                    Precision environmental systems to preserve delicate items at optimal conditions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;
