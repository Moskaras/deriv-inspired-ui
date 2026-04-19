import { ShieldCheck, Award, Globe, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Trust() {
  const stats = [
    { icon: ShieldCheck, title: "Regulated", text: "Licensed and regulated by financial authorities worldwide." },
    { icon: Globe, title: "Global reach", text: "Serving clients in over 190 countries across the globe." },
    { icon: Award, title: "Award winning", text: "Recognized as a leading online broker with multiple industry awards." },
    { icon: HeartHandshake, title: "Customer centric", text: "Putting our clients first with 24/7 dedicated support." },
  ];

  return (
    <section className="py-24 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-sm">
                <stat.icon className="w-8 h-8 text-[#ff444f]" />
              </div>
              <h4 className="text-xl font-bold mb-3">{stat.title}</h4>
              <p className="text-muted-foreground">{stat.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#ff444f] rounded-3xl p-10 lg:p-20 text-white text-center relative overflow-hidden">
          {/* Abstract circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 max-w-3xl mx-auto">
              Ready to start trading with Deriv?
            </h2>
            <p className="text-xl opacity-90 mb-10 max-w-xl mx-auto">
              Join millions of traders who trust us. Create a demo account today and start practicing with $10,000 virtual funds.
            </p>
            <Button className="h-16 px-10 text-xl font-bold bg-white text-[#ff444f] hover:bg-gray-100 transition-transform hover:scale-105 rounded-full">
              Create free demo account
            </Button>
            <p className="mt-8 text-sm opacity-75">
              No credit card required. Fast and easy sign up.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}