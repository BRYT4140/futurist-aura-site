import { Shield, Thermometer, FileCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reasons = [
  {
    icon: Shield,
    title: "State-of-the-Art Security",
    description: "Our vaults are equipped with cutting-edge technology, including biometric access, 24/7 surveillance, and advanced alarm systems, ensuring that your assets are protected against theft and damage.",
  },
  {
    icon: Thermometer,
    title: "Climate-Controlled Environment",
    description: "We understand that certain items require specific conditions to maintain their value. Our climate-controlled vaults provide the perfect environment for everything from jewelry and art to important documents and collectibles.",
  },
  {
    icon: FileCheck,
    title: "Insurance Coverage",
    description: "Enjoy peace of mind knowing that your assets are covered by comprehensive insurance policies. We work with leading insurance providers to ensure that your valuables are protected against unforeseen circumstances.",
  },
  {
    icon: Users,
    title: "Personalized Service",
    description: "Our team of experienced professionals is dedicated to providing you with personalized service tailored to your unique needs. Whether you're storing family heirlooms or business assets, we've got you covered!",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="bg-gradient-primary bg-clip-text text-transparent">Grandsave Security</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Looking for a safe and reliable way to protect your valuable assets? Look no further!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <Card 
              key={index}
              className="group hover:border-primary/50 transition-all duration-300 animate-fade-in-up bg-gradient-card backdrop-blur-sm border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:animate-glow transition-all">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
