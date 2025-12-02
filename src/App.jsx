import DownloadSection from "./components/DownloadSection";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";
import GoldSection from "./components/GoldSection";
import HeroSection from "./components/HeroSection";
import OrderSection from "./components/OrderSection";

function App() {
  return (
    <div className="relative h-screen">
      <HeroSection />
      <OrderSection />
      <FeatureSection />
      <GoldSection />
      <DownloadSection />
      <Footer />
    </div>
  );
}

export default App;
