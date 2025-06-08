import { Calculator, TrendingUp, Shield, Trophy } from "lucide-react";

export function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating icons positioned around the hero section */}
      <div className="floating-element absolute top-20 left-10 text-igh-blue/20">
        <Calculator className="w-16 h-16" />
      </div>
      <div className="floating-element-slow absolute top-32 right-16 text-igh-red/20">
        <TrendingUp className="w-12 h-12" />
      </div>
      <div className="floating-element absolute bottom-20 left-20 text-igh-blue/20">
        <Shield className="w-14 h-14" />
      </div>
      <div className="floating-element-slow absolute bottom-32 right-10 text-igh-red/20">
        <Trophy className="w-10 h-10" />
      </div>
      
      {/* Background geometric shapes */}
      <div className="floating-element absolute top-1/4 left-1/3 w-2 h-2 bg-igh-blue/30 rounded-full"></div>
      <div className="floating-element-slow absolute top-1/2 right-1/4 w-3 h-3 bg-igh-red/30 rounded-full"></div>
      <div className="floating-element absolute bottom-1/3 left-1/2 w-1 h-1 bg-igh-blue/40 rounded-full"></div>
    </div>
  );
}