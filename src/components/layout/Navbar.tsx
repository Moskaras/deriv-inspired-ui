import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger 
} from "@/components/ui/navigation-menu";
import { Menu, X, Globe, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isScrolled ? "bg-background/95 backdrop-blur-md border-border" : "bg-transparent border-transparent"
    )}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-[#ff444f] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
            </div>
            <span className="text-2xl font-bold tracking-tight">deriv</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="gap-2">
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50 text-base font-medium">Trade</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-4 grid gap-3">
                      <div className="p-3 hover:bg-accent rounded-md transition-colors cursor-pointer">
                        <div className="font-semibold text-[#ff444f]">DTrader</div>
                        <div className="text-sm text-muted-foreground text-wrap">A whole new trading experience on a powerful yet easy-to-use platform.</div>
                      </div>
                      <div className="p-3 hover:bg-accent rounded-md transition-colors cursor-pointer">
                        <div className="font-semibold text-[#ff444f]">Deriv MT5</div>
                        <div className="text-sm text-muted-foreground text-wrap">The all-in-one CFD trading platform.</div>
                      </div>
                      <div className="p-3 hover:bg-accent rounded-md transition-colors cursor-pointer">
                        <div className="font-semibold text-[#ff444f]">DBot</div>
                        <div className="text-sm text-muted-foreground text-wrap">Automated trading at your fingertips. No coding needed.</div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50 text-base font-medium">Markets</NavigationMenuTrigger>
                  <NavigationMenuContent>
                     <div className="w-[400px] p-4 grid gap-3">
                      {["Forex", "Derived", "Stocks & Indices", "Cryptocurrencies", "Commodities"].map((market) => (
                        <div key={market} className="p-2 hover:bg-accent rounded-md transition-colors cursor-pointer flex items-center justify-between group">
                          <span className="font-medium">{market}</span>
                          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="px-4 py-2 hover:text-[#ff444f] transition-colors cursor-pointer text-base font-medium">About us</NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="px-4 py-2 hover:text-[#ff444f] transition-colors cursor-pointer text-base font-medium">Resources</NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-[#ff444f] transition-colors mr-4">
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium">EN</span>
          </div>
          <Button variant="outline" className="hidden sm:inline-flex border-border hover:bg-accent font-semibold">Log in</Button>
          <Button className="bg-[#ff444f] hover:bg-[#e63e48] text-white font-bold px-6">Create free demo account</Button>
          
          <button 
            className="lg:hidden p-2 hover:bg-accent rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <div className="space-y-4">
            <div className="font-semibold text-lg border-b pb-2">Trade</div>
            <div className="font-semibold text-lg border-b pb-2">Markets</div>
            <div className="font-semibold text-lg border-b pb-2">About us</div>
            <div className="font-semibold text-lg border-b pb-2">Resources</div>
          </div>
          <div className="pt-4 flex flex-col gap-3">
            <Button variant="outline" className="w-full h-12">Log in</Button>
            <div className="flex items-center justify-center gap-2 py-2">
               <Globe className="w-4 h-4" />
               <span className="text-sm font-medium">English</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}