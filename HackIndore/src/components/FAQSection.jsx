import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "Who can participate in TechHack 2024?",
      answer: "TechHack 2024 is open to students, professionals, and anyone passionate about technology and innovation. Whether you're a beginner or an expert, we welcome participants of all skill levels."
    },
    {
      question: "Do I need a team to participate?",
      answer: "While you can participate solo, we encourage team formation! Teams can have 2-4 members. We'll have team formation sessions during the opening ceremony to help you find teammates with complementary skills."
    },
    {
      question: "What should I bring to the hackathon?",
      answer: "Bring your laptop, charger, any hardware you might need, and your enthusiasm! We'll provide food, drinks, workspace, power outlets, and high-speed WiFi. Don't forget a sleeping bag if you plan to stay overnight."
    },
    {
      question: "Are there any costs to participate?",
      answer: "No! TechHack 2024 is completely free to attend. We provide meals, snacks, swag, and all the resources you need. Just bring your creativity and coding skills!"
    },
    {
      question: "What kind of projects can I build?",
      answer: "You can build anything! Web apps, mobile apps, hardware projects, AI/ML solutions, games, or any innovative tech solution. We encourage projects that solve real-world problems and make a positive impact."
    },
    {
      question: "Will there be mentors available?",
      answer: "Yes! We have industry experts from top tech companies available throughout the event to provide guidance, technical support, and feedback on your projects."
    },
    {
      question: "How are projects judged?",
      answer: "Projects are judged based on innovation, technical implementation, design, and potential impact. Our panel includes industry professionals, investors, and technical experts."
    },
    {
      question: "Can I start working on my project before the event?",
      answer: "No, all code must be written during the 48-hour event period. However, you can brainstorm ideas, form teams, and do research beforehand. Pre-existing code libraries and frameworks are allowed."
    }
  ];

  return (
    <section id="faq" className="py-20 px-6 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Got questions? We've got answers! Find everything you need to know about TechHack 2024.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-gradient-card border border-border/50 rounded-lg px-6 hover:border-primary/30 transition-colors"
            >
              <AccordionTrigger className="text-left font-medium text-card-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="mailto:hello@techhack2024.com"
            className="text-primary hover:text-primary-glow font-medium transition-colors"
          >
            Contact us at hello@techhack2024.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;