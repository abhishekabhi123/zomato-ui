import FeatureSection from "./components/FeatureSection";
import HeroSection from "./components/HeroSection";
import OrderSection from "./components/OrderSection";

function App() {
  return (
    <div className="relative w-screen h-screen">
      <HeroSection />
      <OrderSection />
      <FeatureSection />
    </div>
  );
}

export default App;
