import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Calendar, Scale, Quote, CheckCircle } from "lucide-react";

export default function TaxServices() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20" style={{ backgroundColor: '#1f2937' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#ffffff' }}>
              Maximize Your Refunds & Minimize Tax Stress
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: '#ffffff' }}>
              We handle everything—preparation, planning, resolution—so you can focus on what matters.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Tax Preparation */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <FileText className="text-igh-blue w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Tax Preparation</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  Accurate federal & state filings (personal & business) with maximized deductions.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Personal and business returns
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Maximize deductions and credits
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Federal and state filing
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Electronic filing available
                  </li>
                </ul>
                <Button 
                  className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white font-medium"
                  onClick={() => {
                    const element = document.getElementById('contact-form');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Get Started →
                </Button>
              </CardContent>
            </Card>

            {/* Tax Planning */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Calendar className="text-igh-blue w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Tax Planning</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Year-round strategies for optimizing withholding, credits, investments.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Quarterly tax planning sessions
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Investment tax strategies
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Withholding optimization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Retirement planning
                  </li>
                </ul>
                <Button 
                  className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white font-medium"
                  onClick={() => {
                    const element = document.getElementById('contact-form');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Book Planning Session →
                </Button>
              </CardContent>
            </Card>

            {/* Tax Resolution */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Scale className="text-igh-red w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Tax Resolution</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  IRS back taxes, payment plans, penalty abatement, offers-in-compromise.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    IRS back tax resolution
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Payment plan negotiation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Penalty abatement
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Offers-in-compromise
                  </li>
                </ul>
                <Button 
                  className="w-full bg-igh-red hover:bg-igh-red/90 text-white font-medium"
                  onClick={() => {
                    const element = document.getElementById('contact-form');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Resolve My Tax Issue →
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-blue text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Federally Authorized</h3>
                <p className="text-gray-600">
                  Enrolled Agents with Master of Science in Taxation (MST) qualifications
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-red text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Local Experts</h3>
                <p className="text-gray-600">
                  Serving Orange County with personalized service since 2024
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-blue text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Proven Results</h3>
                <p className="text-gray-600">
                  Millions saved for businesses through strategic tax planning
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Client Testimonial */}
          <Card className="bg-igh-blue text-white text-center">
            <CardContent className="p-8">
              <Quote className="w-8 h-8 mx-auto mb-4 opacity-70" />
              <p className="text-xl mb-4">
                "They saved us over $17 million—top-tier planning."
              </p>
              <p className="font-semibold">— Darlena Tran, EA</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Detailed Service Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-igh-gray mb-6">Comprehensive Tax Solutions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Personal Tax Returns</h3>
                  <p className="text-gray-600">
                    We prepare accurate individual tax returns, ensuring you claim every deduction and credit you're entitled to. Our team stays current with tax law changes to maximize your refund.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Business Tax Returns</h3>
                  <p className="text-gray-600">
                    From sole proprietorships to corporations, we handle all types of business returns with expertise in entity-specific tax strategies and compliance requirements.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Multi-State Filing</h3>
                  <p className="text-gray-600">
                    Our team manages complex multi-state tax situations, ensuring compliance with varying state tax laws and regulations.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-igh-gray mb-6">Year-Round Support</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Quarterly Check-ins</h3>
                  <p className="text-gray-600">
                    Regular quarterly meetings to review your tax situation, adjust withholdings, and plan for upcoming tax obligations.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Tax Law Updates</h3>
                  <p className="text-gray-600">
                    Stay informed about tax law changes that could affect your situation with our regular updates and personalized advice.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Emergency Support</h3>
                  <p className="text-gray-600">
                    When tax issues arise unexpectedly, our team is ready to provide immediate assistance and resolution strategies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
}
