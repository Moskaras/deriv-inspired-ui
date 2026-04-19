import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BarChart3, Coins, Database, Zap } from "lucide-react";

const markets = [
  {
    title: "Forex",
    description: "Trade popular major, minor, and exotic currency pairs with tight spreads.",
    icon: TrendingUp,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Derived",
    description: "Enjoy trading on markets that simulate real-world market movements but aren't affected by real-world events.",
    icon: Database,
    color: "text-[#ff444f]",
    bg: "bg-[#ff444f]/10",
    badge: "Exclusive",
  },
  {
    title: "Stocks & Indices",
    description: "Trade CFDs on stocks of your favorite companies and global indices.",
    icon: BarChart3,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "Cryptocurrencies",
    description: "Speculate on the price movements of major cryptocurrencies without owning them.",
    icon: Coins,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
];

export function Markets() {
  return (
    <section className="py-24 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Markets you can trade</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience the widest range of markets on one platform, tailored for every trading style.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {markets.map((market, index) => (
            <motion.div
              key={market.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-[#ff444f]/50 transition-colors cursor-pointer group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${market.bg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                    <market.icon className={`w-6 h-6 ${market.color}`} />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-xl">{market.title}</CardTitle>
                    {market.badge && (
                      <Badge variant="secondary" className="bg-[#ff444f]/10 text-[#ff444f] border-none">
                        {market.badge}
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-base">
                    {market.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-semibold flex items-center gap-1 group-hover:text-[#ff444f] transition-colors">
                    Trade now <Zap className="w-3 h-3" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}