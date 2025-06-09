import { Link } from "wouter";
import { BarChart3, CheckCircle, Facebook, Linkedin, Twitter } from "lucide-react";
import logoImg from "@assets/image_1749424280645.png";

export function Footer() {
  return (
    <footer className="bg-igh-gray text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logoImg} 
                alt="IGH Tax Services Logo" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4">
              Comprehensive financial and tax services tailored to your goals. 
              Serving Orange County with professional, reliable expertise.
            </p>
            
            {/* Interactive Map */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-3 text-white">Find Us</h4>
              <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
                  alt="Interactive map showing our location in Garden Grove, CA" 
                  className="w-full h-48 object-cover"
                />
                <div className="p-3 bg-gray-700">
                  <p className="text-sm text-gray-300">Click to view interactive map</p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h4 className="text-lg font-semibold mb-3 text-white">Contact Information</h4>
              <div className="text-sm text-gray-300">
                <p className="mb-1">11501 Brookhurst St, Ste 204, Garden Grove, CA 92840</p>
                <p>(714) 266-6603 • ingoodhandsservices714@gmail.com</p>
              </div>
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
