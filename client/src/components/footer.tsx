import { Link } from "wouter";
import { BarChart3, CheckCircle, Facebook, Linkedin, Twitter } from "lucide-react";
import logoImg from "@assets/image_1749424280645.png";

import Logo_1 from "@assets/Logo 1.png";

export function Footer() {
  return (
    <footer className="text-white py-12 bg-[#4c4949]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={Logo_1} 
                alt="IGH Tax Services Logo" 
                className="h-16 w-auto"
              />
            </div>
            <p className="font-body text-white mb-4">
              Comprehensive financial and tax services tailored to your goals. 
              Serving Orange County with professional, reliable expertise.
            </p>
            


            {/* Contact Information */}
            <div>
              <h4 className="font-subheading text-lg font-semibold mb-3 text-white tracking-wide">CONTACT INFORMATION</h4>
              <div className="font-body text-sm text-white">
                <p className="mb-1">11501 Brookhurst St, Ste 204, Garden Grove, CA 92840</p>
                <p>(714) 266-6603 • ingoodhandsservices714@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-subheading text-lg font-semibold mb-4 text-white tracking-wide">SERVICES</h4>
            <ul className="space-y-2 text-white">
              <li>
                <Link href="/tax" className="font-body hover:text-igh-gold transition-colors">
                  Tax Services
                </Link>
              </li>
              <li>
                <Link href="/business" className="font-body hover:text-igh-gold transition-colors">
                  Business Services
                </Link>
              </li>

              <li>
                <Link href="/resources" className="font-body hover:text-igh-gold transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-subheading text-lg font-semibold mb-4 text-white tracking-wide">RESOURCES</h4>
            <ul className="space-y-2 text-white">
              <li>
                <button 
                  onClick={() => {
                    window.location.href = '/resources';
                    setTimeout(() => {
                      const tabButton = document.querySelector('[value="federal"]') as HTMLButtonElement;
                      if (tabButton) tabButton.click();
                    }, 100);
                  }}
                  className="font-body hover:text-igh-gold transition-colors text-left"
                >
                  Federal Tax
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    window.location.href = '/resources';
                    setTimeout(() => {
                      const tabButton = document.querySelector('[value="state"]') as HTMLButtonElement;
                      if (tabButton) tabButton.click();
                    }, 100);
                  }}
                  className="font-body hover:text-igh-gold transition-colors text-left"
                >
                  State Tax
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    window.location.href = '/resources';
                    setTimeout(() => {
                      const tabButton = document.querySelector('[value="calendar"]') as HTMLButtonElement;
                      if (tabButton) tabButton.click();
                    }, 100);
                  }}
                  className="font-body hover:text-igh-gold transition-colors text-left"
                >
                  Tax Calendar
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    window.location.href = '/resources';
                    setTimeout(() => {
                      const tabButton = document.querySelector('[value="templates"]') as HTMLButtonElement;
                      if (tabButton) tabButton.click();
                    }, 100);
                  }}
                  className="font-body hover:text-igh-gold transition-colors text-left"
                >
                  Letters & Templates
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-gray-300 hover:text-igh-blue transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-igh-blue transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-igh-blue transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 IGH Tax Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
