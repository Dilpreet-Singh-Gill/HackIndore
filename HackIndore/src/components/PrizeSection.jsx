import { Card } from "./ui/card";
import { Trophy, Award, Gift, Star } from "lucide-react";

const PrizesSection = () => {
  const prizes = [
    {
      place: "1st Place",
      amount: "$20,000",
      icon: Trophy,
      gradient: "bg-gradient-primary",
      description: "Grand prize winner + mentorship program",
      perks: ["Cash Prize", "1-Year Mentorship", "Job Interview Fast-Track", "Feature in TechCrunch"]
    },
    {
      place: "2nd Place",
      amount: "$12,000",
      icon: Award,
      gradient: "bg-gradient-accent",
      description: "Runner-up prize + internship opportunities",
      perks: ["Cash Prize", "Paid Internship Offers", "GitHub Pro Account", "Conference Tickets"]
    },
    {
      place: "3rd Place",
      amount: "$8,000",
      icon: Gift,
      gradient: "bg-secondary",
      description: "Third place + tech goodies bundle",
      perks: ["Cash Prize", "Latest Tech Gadgets", "Online Course Credits", "Networking Events"]
    }
  ];

  const specialPrizes = [
    { title: "Best AI/ML Solution", prize: "$5,000", sponsor: "Google Cloud" },
    { title: "Most Innovative Design", prize: "$3,000", sponsor: "Adobe" },
    { title: "Best Sustainability Hack", prize: "$4,000", sponsor: "Microsoft" },
    { title: "People's Choice Award", prize: "$2,000", sponsor: "Community Vote" },
    { title: "Best Use of API", prize: "$3,000", sponsor: "Stripe" },
    { title: "Most Impactful Solution", prize: "$4,000", sponsor: "Meta" }
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Prizes & Rewards
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compete for over $50,000 in prizes, plus exclusive opportunities and recognition from industry leaders.
          </p>
        </div>

        {/* Main Prizes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {prizes.map((prize, index) => {
            const Icon = prize.icon;
            return (
              <Card
                key={index}
                className="relative p-8 bg-gradient-card border-border/50 hover:shadow-card transition-all duration-500 group overflow-hidden"
              >
                {/* Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 text-center">
                  <div className={`${prize.gradient} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold mb-2 text-card-foreground">{prize.place}</h3>
                  <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
                    {prize.amount}
                  </div>
                  <p className="text-muted-foreground mb-6">{prize.description}</p>

                  <div className="space-y-2">
                    {prize.perks.map((perk, perkIndex) => (
                      <div key={perkIndex} className="flex items-center gap-2 text-sm">
                        <Star className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Special Category Prizes */}
        <div className="bg-gradient-card rounded-2xl p-8 border border-border/50 shadow-card">
          <h3 className="text-3xl font-bold text-center mb-8 text-card-foreground">
            Special Category Awards
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialPrizes.map((special, index) => (
              <div
                key={index}
                className="bg-background/50 backdrop-blur-sm p-6 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-300 group"
              >
                <h4 className="font-semibold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                  {special.title}
                </h4>
                <div className="text-2xl font-bold text-primary mb-2">{special.prize}</div>
                <div className="text-sm text-muted-foreground">
                  Sponsored by <span className="text-accent font-medium">{special.sponsor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Prize Pool */}
        <div className="mt-12 text-center">
          <Card className="inline-block p-8 bg-gradient-primary text-primary-foreground shadow-primary">
            <div className="flex items-center gap-4">
              <Trophy className="w-8 h-8" />
              <div>
                <div className="text-sm opacity-90">Total Prize Pool</div>
                <div className="text-4xl font-bold">$50,000+</div>
                <div className="text-sm opacity-90">Plus exclusive opportunities</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PrizesSection;