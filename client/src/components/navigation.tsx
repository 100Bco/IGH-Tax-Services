import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, BarChart3, CheckCircle } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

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
      <div className="flex items-center space-x-3 cursor-pointer">
        <div className="flex items-center relative">
          <BarChart3 className="text-gray-300 w-8 h-8" />
          <CheckCircle className="text-igh-red w-5 h-5 absolute -right-1 -bottom-1 fill-current" />
        </div>
        <div className="text-2xl font-bold">
          <span className="text-gray-300">IGH</span>
          <span className="text-igh-blue">TAX</span>
          <div className="text-igh-blue text-sm font-medium -mt-1">SERVICES</div>
        </div>
      </div>
    </Link>
  );

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-igh-gray hover:text-igh-blue font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Button 
              className="bg-igh-blue hover:bg-igh-blue/90 text-white font-medium"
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
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-igh-gray hover:text-igh-blue font-medium transition-colors py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button 
                    className="bg-igh-blue hover:bg-igh-blue/90 text-white font-medium mt-4"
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
  );
}
