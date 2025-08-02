import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ScheduleSection from "./components/ScheduleSection";
import PrizesSection from "./components/PrizeSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <div id="about">
        <AboutSection />
      </div>
      <div id="schedule">
        <ScheduleSection />
      </div>
      <div id="prizes">
        <PrizesSection />
      </div>
      <div id="faq">
        <FAQSection />
      </div>
      <Footer />
    </div>
  );
};

export default App;