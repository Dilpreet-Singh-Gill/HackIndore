import { Card } from "./ui/card";
import { Clock, MapPin, Users } from "lucide-react";

const ScheduleSection = () => {
  const schedule = [
    {
      day: "Day 1 - Friday",
      date: "March 15, 2024",
      events: [
        { time: "6:00 PM", title: "Check-in & Registration", description: "Get your badge and welcome kit", icon: Users },
        { time: "7:00 PM", title: "Opening Ceremony", description: "Keynote speakers and theme reveal", icon: MapPin },
        { time: "8:00 PM", title: "Team Formation", description: "Find your teammates and start planning", icon: Users },
        { time: "9:00 PM", title: "Hacking Begins!", description: "Let the coding marathon begin", icon: Clock },
      ]
    },
    {
      day: "Day 2 - Saturday",
      date: "March 16, 2024",
      events: [
        { time: "9:00 AM", title: "Breakfast & Networking", description: "Fuel up for the day ahead", icon: Users },
        { time: "12:00 PM", title: "Mentor Check-ins", description: "Get guidance from industry experts", icon: MapPin },
        { time: "6:00 PM", title: "Sponsor Showcase", description: "Learn about sponsor APIs and tools", icon: Clock },
        { time: "8:00 PM", title: "Dinner & Entertainment", description: "Recharge with great food and fun", icon: Users },
      ]
    },
    {
      day: "Day 3 - Sunday",
      date: "March 17, 2024",
      events: [
        { time: "9:00 AM", title: "Final Sprint", description: "Last chance to perfect your project", icon: Clock },
        { time: "12:00 PM", title: "Submissions Due", description: "Submit your project and demo video", icon: MapPin },
        { time: "2:00 PM", title: "Judging & Demos", description: "Present your solutions to judges", icon: Users },
        { time: "5:00 PM", title: "Awards Ceremony", description: "Celebrate winners and closing remarks", icon: Clock },
      ]
    }
  ];

  return (
    <section className="py-20 px-6 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Event Schedule
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Three days of non-stop innovation, learning, and fun. Here's what to expect throughout the hackathon.
          </p>
        </div>

        <div className="space-y-12">
          {schedule.map((day, dayIndex) => (
            <div key={dayIndex} className="relative">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{day.day}</h3>
                <p className="text-primary font-medium">{day.date}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {day.events.map((event, eventIndex) => {
                  const Icon = event.icon;
                  return (
                    <Card
                      key={eventIndex}
                      className="p-6 bg-gradient-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-card group relative overflow-hidden"
                    >
                      {/* Background Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                            {event.time}
                          </div>
                        </div>

                        <h4 className="text-lg font-semibold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                          {event.title}
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* Connecting Line */}
              {dayIndex < schedule.length - 1 && (
                <div className="flex justify-center mt-8">
                  <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block p-6 bg-gradient-primary text-primary-foreground">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6" />
              <div>
                <div className="font-semibold">Total Duration</div>
                <div className="text-primary-foreground/80">48 Hours of Non-Stop Innovation</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;