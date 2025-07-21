import { Calculator, TrendingUp, Shield, Trophy } from "lucide-react";

export function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating icons positioned away from main content - hidden on mobile */}
      <div className="floating-element absolute top-16 left-4 text-igh-blue/20 hidden lg:block">
        <Calculator className="w-16 h-16" />
      </div>
      <div className="floating-element-slow absolute top-24 right-4 text-igh-red/20 hidden lg:block">
        <TrendingUp className="w-12 h-12" />
      </div>
      <div className="floating-element absolute bottom-16 left-4 text-igh-blue/20 hidden lg:block">
        <Shield className="w-14 h-14" />
      </div>
      <div className="floating-element-slow absolute bottom-24 right-4 text-igh-red/20 hidden lg:block">
        <Trophy className="w-10 h-10" />
      </div>
      
      {/* Background geometric shapes - reduced on mobile */}
      <div className="floating-element absolute top-1/4 left-1/3 w-1 h-1 lg:w-2 lg:h-2 bg-igh-blue/30 rounded-full"></div>
      <div className="floating-element-slow absolute top-1/2 right-1/4 w-1 h-1 lg:w-3 lg:h-3 bg-igh-red/30 rounded-full"></div>
      <div className="floating-element absolute bottom-1/3 left-1/2 w-1 h-1 bg-igh-blue/40 rounded-full"></div>
    </div>
  );
}