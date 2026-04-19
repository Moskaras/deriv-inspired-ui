import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Markets } from "./components/sections/Markets";
import { Platforms } from "./components/sections/Platforms";
import { Trust } from "./components/sections/Trust";
import { MarketAnalysis } from "./components/sections/MarketAnalysis";
import { EntrySuggestions } from "./components/sections/EntrySuggestions";
import { TradingBot } from "./components/sections/TradingBot";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        <Hero />
        <Markets />
        <Platforms />
        
        {/* New Functional Sections */}
        <div id="analysis">
          <MarketAnalysis />
        </div>
        <div id="signals">
          <EntrySuggestions />
        </div>
        <div id="bot">
          <TradingBot />
        </div>
        
        <Trust />
      </main>
      <Footer />
      <Toaster position="top-right" expand={true} richColors />
    </div>
  );
}

export default App;