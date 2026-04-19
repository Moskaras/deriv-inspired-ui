import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, ArrowUpRight, ArrowDownRight, Zap, Target, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface Signal {
  id: string;
  asset: string;
  type: "Buy" | "Sell";
  entry: string;
  target: string;
  stopLoss: string;
  confidence: number;
  time: string;
}

const initialSignals: Signal[] = [
  { id: "1", asset: "Gold", type: "Buy", entry: "2,034.40", target: "2,055.00", stopLoss: "2,022.00", confidence: 85, time: "2 mins ago" },
  { id: "2", asset: "Volatility 75", type: "Sell", entry: "145.20", target: "140.00", stopLoss: "148.50", confidence: 92, time: "5 mins ago" },
  { id: "3", asset: "GBP/JPY", type: "Buy", entry: "182.45", target: "184.20", stopLoss: "181.50", confidence: 78, time: "12 mins ago" },
  { id: "4", asset: "Ethereum", type: "Sell", entry: "3,450.00", target: "3,280.00", stopLoss: "3,520.00", confidence: 88, time: "15 mins ago" },
];

export function EntrySuggestions() {
  const [signals, setSignals] = useState<Signal[]>(initialSignals);

  // Simulate incoming signals
  useEffect(() => {
    const interval = setInterval(() => {
      const randomAsset = ["USD/JPY", "Nasdaq 100", "Vol 10", "Silver"][Math.floor(Math.random() * 4)];
      const type = Math.random() > 0.5 ? "Buy" : "Sell";
      const newSignal: Signal = {
        id: Date.now().toString(),
        asset: randomAsset,
        type: type as "Buy" | "Sell",
        entry: (Math.random() * 1000).toFixed(2),
        target: (Math.random() * 1100).toFixed(2),
        stopLoss: (Math.random() * 900).toFixed(2),
        confidence: Math.floor(Math.random() * 20) + 75,
        time: "Just now",
      };
      
      setSignals(prev => [newSignal, ...prev.slice(0, 3)]);
      
      toast.info(`New ${type} Signal: ${randomAsset}`, {
        description: `Potential entry at ${newSignal.entry}`,
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff444f]/10 text-[#ff444f] text-sm font-bold mb-6">
            <Zap className="w-4 h-4 fill-[#ff444f]" />
            Real-Time Analysis
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Entry Time Suggestions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our advanced algorithms analyze thousands of data points to give you the highest probability entry suggestions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {signals.map((signal) => (
              <motion.div
                key={signal.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <Card className="h-full border-t-4 transition-all hover:shadow-xl"
                  style={{ borderTopColor: signal.type === "Buy" ? "#10b981" : "#ff444f" }}
                >
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <Badge variant="outline" className="flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3" />
                        {signal.time}
                      </Badge>
                      <div className="text-sm font-bold text-muted-foreground">Conf: {signal.confidence}%</div>
                    </div>
                    <CardTitle className="text-2xl">{signal.asset}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      Action: 
                      <span className={signal.type === "Buy" ? "text-green-500 font-bold" : "text-[#ff444f] font-bold"}>
                        {signal.type.toUpperCase()}
                      </span>
                      {signal.type === "Buy" ? <ArrowUpRight className="w-4 h-4 text-green-500" /> : <ArrowDownRight className="w-4 h-4 text-[#ff444f]" />}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-accent/50 p-3 rounded-lg">
                          <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Entry Price</div>
                          <div className="font-mono font-bold">{signal.entry}</div>
                        </div>
                        <div className="bg-accent/50 p-3 rounded-lg">
                          <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">TP Target</div>
                          <div className="font-mono font-bold text-green-600">{signal.target}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-dashed border-border">
                        <span className="text-xs font-bold text-muted-foreground">Stop Loss</span>
                        <span className="font-mono font-bold text-[#ff444f]">{signal.stopLoss}</span>
                      </div>
                      <button className="w-full py-3 rounded-xl bg-foreground text-background font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                        Trade this signal <Target className="w-4 h-4" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 bg-background border border-border rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Success Rate Analytics</h3>
              <p className="text-muted-foreground">Our signals have maintained an average accuracy of 78% over the last 30 days.</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-lg px-6 py-2 bg-green-500/10 text-green-600 border-none font-bold">
            +78.4% Win Rate
          </Badge>
        </div>
      </div>
    </section>
  );
}