import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, ShieldCheck, Users, Globe } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-[#ff444f]/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-[#ff444f]" />
              Over 25 years of experience in trading
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Trade the world's <br />
              <span className="text-[#ff444f]">markets</span> with ease
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Join over 2.5 million traders worldwide. Trade Forex, Stocks, Cryptocurrencies, and our unique Derived indices on one powerful platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button className="h-14 px-8 text-lg font-bold bg-[#ff444f] hover:bg-[#e63e48] transition-all transform hover:scale-105">
                Create free demo account
              </Button>
              <Button variant="outline" className="h-14 px-8 text-lg font-bold border-2 transform hover:scale-105">
                Learn more
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold">2.5M+</div>
                <div className="text-sm text-muted-foreground">Traders</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold">160M+</div>
                <div className="text-sm text-muted-foreground">Monthly trades</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold">$10B+</div>
                <div className="text-sm text-muted-foreground">Monthly turnover</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/39d88b52-b126-4fa6-a968-291b75dfcfee/hero-trading-platform-dd6d9446-1776591837993.webp" 
                alt="Deriv Trading Platform" 
                className="w-full h-auto"
              />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 z-20 bg-background border border-border p-4 rounded-xl shadow-lg hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold">Fully Regulated</div>
                  <div className="text-xs text-muted-foreground">Trade with peace of mind</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 z-20 bg-background border border-border p-4 rounded-xl shadow-lg hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold">24/7 Support</div>
                  <div className="text-xs text-muted-foreground">Always here to help</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}