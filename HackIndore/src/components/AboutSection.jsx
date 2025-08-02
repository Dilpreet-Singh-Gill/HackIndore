import { Card } from "./ui/card";
import { Code2, Lightbulb, Users, Award } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Code2,
      title: "48 Hours of Coding",
      description: "Non-stop development with mentorship and support from industry experts."
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Create solutions for real-world problems across various technology tracks."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Form teams, network with peers, and learn from diverse perspectives."
    },
    {
      icon: Award,
      title: "Amazing Rewards",
      description: "Win cash prizes, internships, and recognition from top tech companies."
    }
  ];

  return (
    <section className="py-20 px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About TechHack 2024
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The premier hackathon bringing together students, professionals, and innovators
            to solve tomorrow's challenges with today's technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-gradient-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-card group"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-card rounded-2xl p-8 md:p-12 border border-border/50 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-card-foreground">
                Why Participate?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">Learn & Grow:</span> Enhance your skills through hands-on experience and expert mentorship.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">Network:</span> Connect with like-minded developers, recruiters, and industry leaders.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-secondary mt-2"></div>
                  <p className="text-muted-foreground">
                    <span className="text-foreground font-medium">Impact:</span> Build solutions that can make a real difference in the world.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-primary rounded-xl p-8 text-center">
                <div className="text-4xl font-bold text-primary-foreground mb-2">500+</div>
                <div className="text-primary-foreground/80 mb-4">Participants Expected</div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-primary-foreground">48</div>
                    <div className="text-primary-foreground/80">Hours</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary-foreground">$50K</div>
                    <div className="text-primary-foreground/80">Prizes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;