import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Play, Square, Settings2, Activity, Wallet, Info, Bot } from "lucide-react";
import { toast } from "sonner";

export function TradingBot() {
  const [isRunning, setIsRunning] = useState(false);
  const [balance, setBalance] = useState(10000.00);
  const [pnl, setPnl] = useState(0.00);
  const [trades, setTrades] = useState<any[]>([]);
  const [risk, setRisk] = useState([2]);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        const change = (Math.random() - 0.45) * 5; // Slight positive bias
        setPnl(prev => prev + change);
        setBalance(prev => prev + change);
        
        if (Math.random() > 0.8) {
          const newTrade = {
            id: Date.now(),
            asset: "Vol 100 Index",
            pnl: change.toFixed(2),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          };
          setTrades(prev => [newTrade, ...prev.slice(0, 4)]);
          if (change > 0) {
            toast.success(`Bot trade closed: +$${change.toFixed(2)}`, { position: "bottom-right" });
          } else {
            toast.error(`Bot trade closed: $${change.toFixed(2)}`, { position: "bottom-right" });
          }
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleBot = () => {
    setIsRunning(!isRunning);
    if (!isRunning) {
      toast.info("Automated bot started with selected strategy");
    } else {
      toast.warning("Automated bot stopped");
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ff444f 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-sm font-bold mb-6">
              <Bot className="w-4 h-4" />
              Next-Gen Automation
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Put your trading on <span className="text-[#ff444f]">autopilot</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our AI-powered trading bot executes strategies 24/7. No coding required—just select your parameters and let the technology handle the rest.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <Settings2 className="w-6 h-6 text-[#ff444f]" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Fully Customizable</h4>
                  <p className="text-sm text-muted-foreground">Adjust risk levels, asset selection, and stake amounts with a simple interface.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <Activity className="w-6 h-6 text-[#ff444f]" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Backtested Strategies</h4>
                  <p className="text-sm text-muted-foreground">Choose from pre-built strategies proven across various market conditions.</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-accent/30 rounded-2xl border border-border border-dashed">
              <div className="flex items-center gap-3 mb-2">
                <Info className="w-5 h-5 text-blue-500" />
                <span className="font-bold text-sm">Quick Tip</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Starting with a lower risk percentage (1-3%) is recommended for automated trading to preserve capital during high volatility.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-2 overflow-hidden bg-card/50 backdrop-blur-sm shadow-2xl">
              <div className="bg-[#ff444f] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs opacity-80 uppercase tracking-wider font-bold">Bot Status</div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-300 animate-pulse' : 'bg-gray-300'}`} />
                      <span className="font-bold">{isRunning ? "Active & Trading" : "Standby Mode"}</span>
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={toggleBot} 
                  variant={isRunning ? "destructive" : "secondary"}
                  className="font-bold px-8 h-12 shadow-lg hover:scale-105 transition-transform"
                >
                  {isRunning ? <><Square className="mr-2 w-4 h-4" /> Stop Bot</> : <><Play className="mr-2 w-4 h-4" /> Start Bot</>}
                </Button>
              </div>

              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label className="text-sm font-bold">Select Asset</Label>
                      <Select defaultValue="vol100">
                        <SelectTrigger className="h-12 border-2">
                          <SelectValue placeholder="Choose asset" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="vol100">Volatility 100 Index</SelectItem>
                          <SelectItem value="btcusd">BTC / USD</SelectItem>
                          <SelectItem value="eurusd">EUR / USD</SelectItem>
                          <SelectItem value="gold">Gold (XAUUSD)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label className="text-sm font-bold">Risk Percentage</Label>
                        <span className="text-sm font-bold text-[#ff444f]">{risk[0]}%</span>
                      </div>
                      <Slider 
                        defaultValue={risk} 
                        max={10} 
                        step={0.5} 
                        onValueChange={setRisk} 
                        className="py-4"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-accent/50 rounded-xl">
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <Wallet className="w-4 h-4 text-[#ff444f]" />
                        Stake Amount
                      </div>
                      <span className="font-bold">$10.00</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border-2 border-border">
                        <div className="text-xs text-muted-foreground font-bold mb-1">Balance</div>
                        <div className="text-xl font-bold font-mono">${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                      </div>
                      <div className="p-4 rounded-xl border-2 border-border">
                        <div className="text-xs text-muted-foreground font-bold mb-1">Total P/L</div>
                        <div className={`text-xl font-bold font-mono ${pnl >= 0 ? 'text-green-500' : 'text-[#ff444f]'}`}>
                          {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="text-sm font-bold">Recent Trades</div>
                      <div className="space-y-2">
                        {trades.length === 0 ? (
                          <div className="text-center py-6 text-sm text-muted-foreground italic border-2 border-dashed rounded-xl">
                            No active trades yet
                          </div>
                        ) : (
                          trades.map(trade => (
                            <div key={trade.id} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${parseFloat(trade.pnl) >= 0 ? 'bg-green-500' : 'bg-[#ff444f]'}`} />
                                <span className="text-xs font-bold">{trade.asset}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-[10px] text-muted-foreground">{trade.time}</span>
                                <span className={`text-xs font-bold ${parseFloat(trade.pnl) >= 0 ? 'text-green-500' : 'text-[#ff444f]'}`}>
                                  {parseFloat(trade.pnl) >= 0 ? '+' : ''}{trade.pnl}
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}