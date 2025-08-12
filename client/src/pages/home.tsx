import HeroSection from "@/components/sections/hero-section";
import FeaturesSection from "@/components/sections/features-section";
import TokenStats from "@/components/sections/token-stats";

const Home = () => {
  return (
    <div className="pt-16 lg:pt-20">
      <HeroSection />
      <FeaturesSection />
      <TokenStats />
    </div>
  );
};

export default Home;
