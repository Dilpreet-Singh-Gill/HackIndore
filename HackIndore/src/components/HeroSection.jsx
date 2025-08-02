import { Button } from "./ui/button";
import { Calendar, Users, Trophy, Code } from "lucide-react";
import heroImage from "../assets/hackathon-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Hackathon Hero"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <Code className="w-8 h-8 text-primary opacity-60" />
      </div>
      <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: '1s' }}>
        <Trophy className="w-10 h-10 text-accent opacity-50" />
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
        <Users className="w-6 h-6 text-secondary opacity-70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent leading-tight">
            TechHack 2024
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Join the ultimate 48-hour coding challenge where innovation meets creativity.
            Build the future, win amazing prizes, and connect with fellow developers.
          </p>

          {/* Event Details */}
          <div className="flex flex-wrap justify-center items-center gap-6 mb-10 text-foreground">
            <div className="flex items-center gap-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-border/50">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="font-medium">March 15-17, 2024</span>
            </div>
            <div className="flex items-center gap-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-border/50">
              <Users className="w-5 h-5 text-accent" />
              <span className="font-medium">500+ Participants</span>
            </div>
            <div className="flex items-center gap-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-border/50">
              <Trophy className="w-5 h-5 text-secondary" />
              <span className="font-medium">$50,000 in Prizes</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="group">
              Register Now
              <div className="ml-2 transition-transform group-hover:translate-x-1">
                →
              </div>
            </Button>
            <Button variant="outline" size="xl" className="border-primary/50 text-primary hover:bg-primary/10">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;