import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, RefreshCw, BarChart3 } from "lucide-react";

const generateMockData = (base: number, volatility: number = 2) => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: `${i}:00`,
    value: base + (Math.random() - 0.5) * volatility,
  }));
};

const assets = [
  { id: "forex", name: "EUR/USD", base: 1.0854, color: "#ff444f" },
  { id: "crypto", name: "Bitcoin", base: 64200, color: "#3b82f6" },
  { id: "derived", name: "Volatility 100", base: 245.30, color: "#10b981" },
];

export function MarketAnalysis() {
  const [activeAsset, setActiveAsset] = useState(assets[0]);
  const [data, setData] = useState(generateMockData(assets[0].base));
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setData(generateMockData(activeAsset.base));
  }, [activeAsset]);

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setData(generateMockData(activeAsset.base));
      setIsRefreshing(false);
    }, 800);
  };

  const trend = data[data.length - 1].value > data[0].value ? "bullish" : "bearish";

  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Market Trend Analysis</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Real-time market insights and trend data across multiple assets. Stay ahead with our live technical analysis.
            </p>
          </div>
          <button 
            onClick={refreshData}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-accent transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle className="text-2xl font-bold">{activeAsset.name} Trend</CardTitle>
                <CardDescription>24h Market Price Action</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={trend === "bullish" ? "default" : "destructive"} className={trend === "bullish" ? "bg-green-500 hover:bg-green-600" : "bg-[#ff444f] hover:bg-[#ff444f]"}>
                  {trend.toUpperCase()}
                </Badge>
                {trend === "bullish" ? <TrendingUp className="text-green-500" /> : <TrendingDown className="text-[#ff444f]" />}
              </div>
            </CardHeader>
            <CardContent className="p-0 sm:p-6">
              <Tabs defaultValue="forex" onValueChange={(v) => setActiveAsset(assets.find(a => a.id === v) || assets[0])}>
                <TabsList className="mb-6 mx-6 sm:mx-0">
                  {assets.map(a => (
                    <TabsTrigger key={a.id} value={a.id}>{a.name}</TabsTrigger>
                  ))}
                </TabsList>
                
                <div className="h-[400px] w-full pr-4 sm:pr-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={activeAsset.color} stopOpacity={0.3}/>
                          <stop offset="95%" stopColor={activeAsset.color} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="time" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis domain={['auto', 'auto']} fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '1px solid #e5e7eb', 
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke={activeAsset.color} 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorValue)" 
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Tabs>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Technical Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <IndicatorRow label="RSI (14)" value="54.2" status="Neutral" />
                <IndicatorRow label="MACD" value="Bullish" status="Buy" color="text-green-500" />
                <IndicatorRow label="Moving Average" value="Sell" status="Strong Sell" color="text-[#ff444f]" />
                <IndicatorRow label="Stochastic" value="42.8" status="Neutral" />
              </CardContent>
            </Card>

            <div className="rounded-2xl border border-border overflow-hidden relative group">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/39d88b52-b126-4fa6-a968-291b75dfcfee/market-analysis-chart-6bd3457f-1776592698453.webp" 
                alt="Analysis Platform" 
                className="w-full h-48 object-cover transition-transform group-hover:scale-105 duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Deep Dive Analysis</h4>
                  <p className="text-white/70 text-sm">Access professional tools on our platforms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndicatorRow({ label, value, status, color = "text-foreground" }: { label: string, value: string, status: string, color?: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <div>
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className={`font-bold ${color}`}>{value}</div>
      </div>
      <Badge variant="outline" className="font-medium">{status}</Badge>
    </div>
  );
}