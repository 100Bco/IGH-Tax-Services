import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Menu, BarChart3, CheckCircle } from "lucide-react";
import logoImg from "@assets/image_1749424280645.png";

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
    { href: "/#services", label: "Services" },
    { href: "/tax-services", label: "Tax Services" },
    { href: "/business-services", label: "Business" },
    { href: "/financial-services", label: "Financial" },
    { href: "/representation-services", label: "Representation" },
    { href: "/resources", label: "Resources" },
  ];

  const Logo = () => (
    <Link href="/">
      <div className="flex items-center space-x-3 cursor-pointer group">
        <div className="transition-transform group-hover:scale-105">
          <img 
            src={logoImg} 
            alt="IGH Tax Services Logo" 
            className="h-12 w-auto"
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
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-igh-gray hover:text-igh-blue font-medium transition-all duration-200 hover:scale-105 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-igh-blue transition-all duration-200 group-hover:w-full"></span>
                </Link>
              ))}
              <Button 
                className="bg-igh-blue hover:bg-igh-blue/90 text-white font-medium ripple transform transition-all duration-200 hover:scale-105 hover:shadow-lg"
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
                    {navItems.map((item, index) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="text-igh-gray hover:text-igh-blue font-medium transition-all duration-200 py-2 animate-slide-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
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
    </>
  );
}
