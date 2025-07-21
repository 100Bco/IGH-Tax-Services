import { Link, useLocation } from "wouter";
import { BarChart3, CheckCircle, Facebook, Linkedin, Youtube } from "lucide-react";
import logoImg from "@assets/image_1749424280645.png";

import Logo_1 from "@assets/Logo 1.png";

export function Footer() {
  const [, setLocation] = useLocation();
  return (
    <footer className="text-white py-12 bg-[#4c4949]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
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
                <Link 
                  href="/resources?tab=federal"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  Federal Tax
                </Link>
              </li>
              <li>
                <Link 
                  href="/resources?tab=state"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  State Tax
                </Link>
              </li>
              <li>
                <Link 
                  href="/resources?tab=calendar"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  Tax Calendar
                </Link>
              </li>
              <li>
                <Link 
                  href="/resources?tab=templates"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  Letters & Templates
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-subheading text-lg font-semibold mb-4 text-white tracking-wide">LEGAL</h4>
            <ul className="space-y-2 text-white">
              <li>
                <Link 
                  href="/privacy-policy"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms-of-use"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link 
                  href="/accessibility"
                  className="font-body hover:text-igh-gold transition-colors block"
                >
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-gray-300 hover:text-igh-gold transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-igh-gold transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-igh-gold transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          <div className="text-gray-400 text-sm text-center">
            Powered by <a 
              href="https://100bold.co/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 underline underline-offset-2 hover:text-igh-gold hover:no-underline transition-colors"
            >
              100Bold
            </a>
          </div>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            © 2025 IGH Tax Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
