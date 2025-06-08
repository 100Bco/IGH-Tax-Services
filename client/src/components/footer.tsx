import { Link } from "wouter";
import { BarChart3, CheckCircle, Facebook, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-igh-gray text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center relative">
                <BarChart3 className="text-gray-400 w-8 h-8" />
                <CheckCircle className="text-igh-red w-5 h-5 absolute -right-1 -bottom-1 fill-current" />
              </div>
              <div className="text-2xl font-bold">
                <span className="text-gray-400">IGH</span>
                <span className="text-igh-blue">TAX</span>
                <div className="text-igh-blue text-sm font-medium -mt-1">SERVICES</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Comprehensive financial and tax services tailored to your goals. 
              Serving Orange County with professional, reliable expertise.
            </p>
            <div className="text-sm text-gray-400">
              <p>11501 Brookhurst St, Ste 204, Garden Grove, CA 92840</p>
              <p>(714) 266-6603 • ingoodhandsservices714@gmail.com</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/tax-services" className="hover:text-igh-blue transition-colors">
                  Tax Services
                </Link>
              </li>
              <li>
                <Link href="/business-services" className="hover:text-igh-blue transition-colors">
                  Business Services
                </Link>
              </li>
              <li>
                <Link href="/financial-services" className="hover:text-igh-blue transition-colors">
                  Financial Services
                </Link>
              </li>
              <li>
                <Link href="/representation-services" className="hover:text-igh-blue transition-colors">
                  Representation
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-igh-blue transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-igh-blue transition-colors">
                  Refund Tracker
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-igh-blue transition-colors">
                  Payment Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-igh-blue transition-colors">
                  Secure File Upload
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-igh-blue transition-colors">
                  Newsletter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-igh-blue transition-colors">
                  Tax Calendar
                </a>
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
