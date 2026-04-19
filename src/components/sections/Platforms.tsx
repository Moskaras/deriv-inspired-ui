import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const platforms = [
  {
    id: "dtrader",
    name: "DTrader",
    headline: "Everything you need to get started",
    description: "A whole new trading experience on a powerful yet easy-to-use platform. Trade over 50+ assets in the form of Digitals, Lookbacks, and Multipliers.",
    features: ["Commission-free", "No hidden fees", "Fixed and variable spreads", "24/7 trading"],
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/39d88b52-b126-4fa6-a968-291b75dfcfee/market-icons-104d0971-1776591838101.webp",
  },
  {
    id: "dbot",
    name: "DBot",
    headline: "Automate your trading ideas",
    description: "Build your own trading bot with a simple drag-and-drop interface. No coding knowledge required.",
    features: ["No coding required", "Pre-built strategies", "Backtest your strategy", "Trade 24/7"],
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/39d88b52-b126-4fa6-a968-291b75dfcfee/dbot-preview-02f623bc-1776591838110.webp",
  },
  {
    id: "mt5",
    name: "Deriv MT5",
    headline: "The all-in-one CFD platform",
    description: "Trade with the world's most popular platform. Access a wide range of asset classes with high leverage and tight spreads.",
    features: ["100+ assets", "High leverage", "Advanced charting tools", "Professional trading"],
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/39d88b52-b126-4fa6-a968-291b75dfcfee/hero-trading-platform-dd6d9446-1776591837993.webp",
  },
];

export function Platforms() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Our trading platforms</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the platform that suits your trading style and needs.
          </p>
        </div>

        <Tabs defaultValue="dtrader" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-accent h-auto p-1 gap-1">
              {platforms.map((p) => (
                <TabsTrigger 
                  key={p.id} 
                  value={p.id}
                  className="px-8 py-3 data-[state=active]:bg-background data-[state=active]:text-[#ff444f] font-bold"
                >
                  {p.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {platforms.map((p) => (
            <TabsContent key={p.id} value={p.id} className="mt-0 outline-none">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-3xl font-bold mb-4">{p.headline}</h3>
                  <p className="text-muted-foreground text-lg mb-8">{p.description}</p>
                  
                  <ul className="space-y-4 mb-10">
                    {p.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-4">
                    <Button className="bg-[#ff444f] hover:bg-[#e63e48] font-bold h-12 px-6">
                      Explore {p.name}
                    </Button>
                    <Button variant="ghost" className="h-12 px-6 font-bold flex items-center gap-2">
                      Go to {p.name} <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl border border-border overflow-hidden bg-accent shadow-xl"
                >
                  <img src={p.image} alt={p.name} className="w-full h-auto object-cover" />
                </motion.div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}