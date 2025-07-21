import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, BarChart3, CheckCircle, ChevronUp, ChevronDown, Search, CreditCard, Upload, Calendar, FileText } from "lucide-react";
import logoImg from "@assets/image_1749424280645.png";

import Logo_1 from "@assets/Logo 1.png";

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "/tax", label: "Tax", type: "service" },
    { href: "/business", label: "Business", type: "service" },
    { href: "/resources", label: "Resources", type: "resource" },
  ];

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (href: string) => location === href;

  const Logo = () => (
    <Link href="/">
      <div className="flex items-center space-x-3 cursor-pointer group">
        <div className="transition-transform group-hover:scale-105">
          <img 
            src={Logo_1} 
            alt="IGH Tax Services Logo" 
            className="h-12 w-auto mt-[-2px] mb-[-2px] pt-[0px] pb-[0px] pl-[0px] pr-[0px]"
          />
        </div>
      </div>
    </Link>
  );

  return (
    <>
      <ScrollProgress />
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-nav shadow-lg' 
          : 'bg-white/95 backdrop-blur-sm shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Logo />

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const active = isActive(item.href);
                const baseColor = item.type === "service" ? "text-igh-navy" : "text-igh-gold";
                const hoverColor = item.type === "service" ? "hover:text-igh-deep-blue" : "hover:text-igh-gold";
                const activeUnderlineColor = item.type === "service" ? "bg-igh-navy" : "bg-igh-gold";
                
                // Special handling for Resources dropdown
                if (item.label === "Resources") {
                  return (
                    <DropdownMenu key={item.href}>
                      <DropdownMenuTrigger asChild>
                        <button className={`font-medium transition-all duration-200 hover:scale-105 relative group tracking-wide flex items-center ${
                          active 
                            ? `${baseColor} font-semibold` 
                            : `text-igh-navy ${hoverColor}`
                        }`}>
                          {item.label}
                          <ChevronDown className="ml-1 h-4 w-4" />
                          <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-200 ${activeUnderlineColor} ${
                            active ? 'w-full' : 'w-0 group-hover:w-full'
                          }`}></span>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 bg-white shadow-lg border">
                        <DropdownMenuItem asChild>
                          <Link href="/resources" className="flex items-center w-full cursor-pointer">
                            <Search className="mr-2 h-4 w-4 text-igh-navy" />
                            Refund Tracker
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/resources" className="flex items-center w-full cursor-pointer">
                            <CreditCard className="mr-2 h-4 w-4 text-igh-navy" />
                            Payment Portal
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/resources" className="flex items-center w-full cursor-pointer">
                            <Upload className="mr-2 h-4 w-4 text-igh-navy" />
                            Secure File Upload
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/resources" className="flex items-center w-full cursor-pointer">
                            <Calendar className="mr-2 h-4 w-4 text-igh-navy" />
                            Tax Calendar
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                }
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-medium transition-all duration-200 hover:scale-105 relative group tracking-wide ${
                      active 
                        ? `${baseColor} font-semibold` 
                        : `text-igh-navy ${hoverColor}`
                    }`}
                  >
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-200 ${activeUnderlineColor} ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
                );
              })}
              <Button 
                className="bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium ripple transform transition-all duration-200 hover:scale-105 hover:shadow-lg"
                onClick={() => {
                  const element = document.getElementById('contact-form');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Free Consultation
              </Button>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="ripple">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] glass-card">
                  <div className="flex flex-col space-y-4 mt-8">
                    {navItems.map((item, index) => {
                      const active = isActive(item.href);
                      const baseColor = item.type === "service" ? "text-igh-navy" : "text-igh-gold";
                      const hoverColor = item.type === "service" ? "hover:text-igh-deep-blue" : "hover:text-igh-gold";
                      
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`font-medium transition-all duration-200 py-2 animate-slide-up tracking-wide ${
                            active 
                              ? `${baseColor} font-semibold` 
                              : `text-igh-navy ${hoverColor}`
                          }`}
                          style={{ animationDelay: `${index * 100}ms` }}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                    <Button 
                      className="bg-igh-blue hover:bg-igh-blue/90 text-white font-medium mt-4 ripple animate-bounce-in"
                      style={{ animationDelay: '600ms' }}
                      onClick={() => {
                        setIsOpen(false);
                        const element = document.getElementById('contact-form');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      Free Consultation
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Back to Top Button */}
      {scrolled && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-igh-blue hover:bg-igh-blue/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-bounce-in"
          size="icon"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-5 w-5" />
        </Button>
      )}
    </>
  );
}
