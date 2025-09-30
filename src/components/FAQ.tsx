import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What items can I store in your vaults?",
    answer: "You can store a wide variety of valuable items including jewelry, artwork, important documents, collectibles, family heirlooms, precious metals, and business assets. Our climate-controlled vaults are suitable for items that require specific environmental conditions to maintain their value and integrity.",
  },
  {
    question: "How secure are your facilities?",
    answer: "Our facilities feature state-of-the-art security including biometric access control, 24/7 AI-powered surveillance, advanced alarm systems, reinforced vault construction, and round-the-clock security personnel. We employ multiple layers of security to ensure maximum protection for your valuables.",
  },
  {
    question: "What are your access hours?",
    answer: "We offer flexible access hours to accommodate your schedule. Our standard hours are Monday-Friday 8:00 AM - 8:00 PM, Saturday 9:00 AM - 6:00 PM, and Sunday 10:00 AM - 4:00 PM. We also provide 24/7 emergency access for premium members. Contact us to discuss your specific access needs.",
  },
  {
    question: "Is my property insured while in storage?",
    answer: "Yes! All items stored with us are covered by comprehensive insurance policies. We work with leading insurance providers to ensure your valuables are protected against theft, damage, and unforeseen circumstances. Additional coverage options are available based on your specific needs.",
  },
  {
    question: "What sizes of safe deposit boxes do you offer?",
    answer: "We offer safe deposit boxes in various sizes to accommodate different storage needs, ranging from small boxes (3x5 inches) perfect for documents and jewelry, to large boxes (10x10 inches) suitable for larger items. We can help you select the right size based on what you need to store.",
  },
  {
    question: "How does the biometric access system work?",
    answer: "Our biometric access system uses advanced multi-factor authentication including fingerprint scanning, iris recognition, and facial recognition technology. When you sign up, we'll register your biometric data in our secure system. This ensures that only you can access your vault, providing the highest level of security.",
  },
  {
    question: "Can I access my vault remotely or check its status?",
    answer: "While physical access to the vault requires your presence for security reasons, we provide a secure online portal where you can view your account details, schedule visits, manage inventory, and receive notifications about your storage unit. You can also contact our 24/7 customer service for any inquiries.",
  },
  {
    question: "What is your climate control system?",
    answer: "Our climate-controlled environment maintains optimal temperature (65-70°F) and humidity levels (45-55% RH) to preserve delicate items such as artwork, documents, and collectibles. The system is monitored 24/7 with automatic alerts to ensure consistent conditions that protect your valuables from deterioration.",
  },
  {
    question: "How do I get started with Grandsave Security?",
    answer: "Getting started is easy! Simply contact us through our website, phone, or visit our facility. We'll schedule a consultation to understand your storage needs, show you our facilities, and help you select the right storage solution. Once you're ready, we'll complete the registration process including biometric enrollment, and you can begin storing your valuables immediately.",
  },
  {
    question: "What happens in case of an emergency?",
    answer: "We have comprehensive emergency protocols in place including backup power systems, fire suppression systems, and disaster recovery plans. Our 24/7 monitoring team is trained to respond immediately to any emergency situation. Premium members have access to emergency contact services and priority assistance at any time.",
  },
];

const FAQSection = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Frequently Asked Questions</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Got <span className="bg-gradient-primary bg-clip-text text-transparent">Questions?</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find answers to common questions about our vault services, security measures, and how we protect your valuable assets.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto animate-fade-in">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border/50 rounded-lg px-6 bg-gradient-card backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
              >
                <AccordionTrigger className="text-left hover:text-primary transition-colors py-6">
                  <span className="text-lg font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center animate-fade-in">
          <div className="max-w-2xl mx-auto p-12 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team is here to help! Contact us and we'll be happy to answer any questions you may have.
            </p>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-gradient-primary text-white font-semibold hover:shadow-glow transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
