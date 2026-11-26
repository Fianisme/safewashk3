import Hero from "./components/Hero";
import SopCarousel from "./components/SopCarousel";
import ToolsBento from "./components/ToolsBento";
import HazardSection from "./components/HazardSection";
import ApdSection from "./components/ApdSection";
import ChecklistSection from "./components/ChecklistSection";
import QuizSection from "./components/QuizSection";
import Footer from "./components/Footer";
import WmOverlay from "./components/wmoverlay";

const showWatermark = import.meta.env.VITE_SHOW_WATERMARK !== "false";

export default function App() {
  return (
    <div className="min-h-screen scroll-smooth font-sans antialiased">
      <Hero />
      <main>
        <SopCarousel />
        <ToolsBento />
        <HazardSection />
        <ApdSection />
        <ChecklistSection />
        <QuizSection />
      </main>
      <Footer />
      {showWatermark && <WmOverlay />}
    </div>
  );
}