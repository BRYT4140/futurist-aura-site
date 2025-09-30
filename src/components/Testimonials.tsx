import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Art Collector",
    content: "Grandsave Security has been protecting my art collection for over 5 years. The climate-controlled environment and advanced security give me complete peace of mind. The staff is professional and always available when I need access.",
    rating: 5,
    initials: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    content: "As a business owner, I need to know my important documents and assets are secure. The biometric access and 24/7 monitoring at Grandsave is exactly what I was looking for. Highly recommended!",
    rating: 5,
    initials: "MC",
  },
  {
    name: "Emily Rodriguez",
    role: "Jewelry Designer",
    content: "The personalized service is what sets Grandsave apart. They understand the value of my pieces and treat them with the utmost care. The flexible access hours are perfect for my business needs.",
    rating: 5,
    initials: "ER",
  },
  {
    name: "David Thompson",
    role: "Private Collector",
    content: "I've stored my family heirlooms here for years. The insurance coverage and security measures are top-notch. It's reassuring to know that generations of memories are protected by the best.",
    rating: 5,
    initials: "DT",
  },
  {
    name: "Lisa Park",
    role: "Financial Advisor",
    content: "I recommend Grandsave to all my clients who need secure storage. The facility is state-of-the-art, and the customer service is exceptional. They truly care about protecting your valuables.",
    rating: 5,
    initials: "LP",
  },
  {
    name: "James Wilson",
    role: "Real Estate Investor",
    content: "Outstanding vault services! The technology they use is impressive, and the staff is knowledgeable. I trust them completely with my most valuable possessions and important documents.",
    rating: 5,
    initials: "JW",
  },
];

const TestimonialsSection = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Client <span className="bg-gradient-primary bg-clip-text text-transparent">Testimonials</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Hear what our valued clients have to say about 
            their experience with Grandsave Security Company.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group hover:border-primary/50 transition-all duration-300 hover:shadow-glow animate-fade-in-up bg-gradient-card backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-10 h-10 text-primary/30" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-gradient-primary text-white font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold group-hover:text-primary transition-colors">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center animate-fade-in">
          <Card className="max-w-3xl mx-auto bg-gradient-primary/10 border-primary/20 backdrop-blur-sm">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Join Our Family</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Experience the peace of mind that comes with knowing your valuables are in the safest hands!
              </p>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-gradient-primary text-white font-semibold hover:shadow-glow transition-all duration-300"
              >
                Get Started Today
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
