import { Facebook, Twitter, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const sections = [
    {
      title: "Trade",
      links: ["DTrader", "Deriv MT5", "Deriv X", "Deriv EZ", "SmartTrader", "Binary Bot"],
    },
    {
      title: "Markets",
      links: ["Forex", "Derived", "Stocks & indices", "Cryptocurrencies", "Commodities"],
    },
    {
      title: "About us",
      links: ["Who we are", "Our principles", "Contact us", "Careers", "Partner with us"],
    },
    {
      title: "Resources",
      links: ["Help centre", "Community", "Payment methods", "Deriv life", "Glossary"],
    },
    {
      title: "Legal",
      links: ["Regulatory information", "Terms and conditions", "Secure and responsible trading"],
    },
  ];

  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-20">
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-lg mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground hover:text-[#ff444f] transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#ff444f] rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-sm rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight">deriv</span>
          </div>

          <div className="flex items-center gap-6">
            <Facebook className="w-5 h-5 text-muted-foreground hover:text-[#ff444f] cursor-pointer" />
            <Twitter className="w-5 h-5 text-muted-foreground hover:text-[#ff444f] cursor-pointer" />
            <Instagram className="w-5 h-5 text-muted-foreground hover:text-[#ff444f] cursor-pointer" />
            <Youtube className="w-5 h-5 text-muted-foreground hover:text-[#ff444f] cursor-pointer" />
            <Linkedin className="w-5 h-5 text-muted-foreground hover:text-[#ff444f] cursor-pointer" />
          </div>

          <p className="text-muted-foreground text-sm">
            © 2024 Deriv. All rights reserved.
          </p>
        </div>

        <div className="mt-12 p-6 bg-accent/50 rounded-lg text-xs text-muted-foreground leading-relaxed">
          <p className="mb-4">
            Deriv is a regulated provider of online trading services. High-risk warning: Trading involves high risks and may not be suitable for all investors. You should only trade with money you can afford to lose.
          </p>
          <p>
            The financial products offered by Deriv include options, contracts for difference (CFDs), and other complex derivatives. Trading these products carries a high level of risk and can result in the loss of your entire capital.
          </p>
        </div>
      </div>
    </footer>
  );
}