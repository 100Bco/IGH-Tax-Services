import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Search, 
  Calendar, 
  FileText, 
  GraduationCap, 
  Calculator,
  Clock,
  Download,
  ExternalLink,
  BookOpen,
  HelpCircle,
  DollarSign,
  Building
} from "lucide-react";

export default function Resources() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20" style={{ backgroundColor: '#1f2937' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#ffffff' }}>
              Resources Hub
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: '#ffffff' }}>
              Tools, calculators, and educational resources to help you stay informed and make better financial decisions
            </p>
          </div>
        </div>
      </section>

      {/* Main Resources Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Refund Tracker */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Search className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Refund Tracker</h3>
                <p className="text-gray-700 text-sm mb-4">Check your federal and state refund status</p>
                <Button 
                  variant="link" 
                  className="text-igh-blue font-medium p-0"
                  onClick={() => window.open('https://www.irs.gov/refunds', '_blank')}
                >
                  Track Now →
                </Button>
              </CardContent>
            </Card>

            {/* Payment Guidelines */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Calendar className="text-igh-red w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Guidelines</h3>
                <p className="text-gray-700 text-sm mb-4">Due dates, calculators & payment options</p>
                <Button 
                  variant="link" 
                  className="text-igh-red font-medium p-0"
                  onClick={() => {
                    const element = document.getElementById('payment-guidelines');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  View Guidelines →
                </Button>
              </CardContent>
            </Card>

            {/* Business Tools */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Building className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Tools</h3>
                <p className="text-gray-700 text-sm mb-4">Templates, calendars & business resources</p>
                <Button 
                  variant="link" 
                  className="text-igh-blue font-medium p-0"
                  onClick={() => {
                    const element = document.getElementById('business-tools');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Download Tools →
                </Button>
              </CardContent>
            </Card>

            {/* Tax Education */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <GraduationCap className="text-igh-red w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Tax Education</h3>
                <p className="text-gray-700 text-sm mb-4">Articles, guides & educational content</p>
                <Button 
                  variant="link" 
                  className="text-igh-red font-medium p-0"
                  onClick={() => {
                    const element = document.getElementById('tax-education');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Learn More →
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Payment Guidelines Section */}
      <section id="payment-guidelines" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Tax Payment Guidelines</h2>
            <p className="text-xl text-gray-600">Important dates and payment information for 2024</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-igh-gray">
                  <Calendar className="w-6 h-6 mr-2 text-igh-blue" />
                  Important Tax Dates 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Individual Returns Due</span>
                    <span className="text-igh-red font-semibold">April 15, 2024</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Q1 Estimated Taxes</span>
                    <span className="text-igh-red font-semibold">April 15, 2024</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Q2 Estimated Taxes</span>
                    <span className="text-igh-red font-semibold">June 17, 2024</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">Q3 Estimated Taxes</span>
                    <span className="text-igh-red font-semibold">September 16, 2024</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Q4 Estimated Taxes</span>
                    <span className="text-igh-red font-semibold">January 15, 2025</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-igh-gray">
                  <Calculator className="w-6 h-6 mr-2 text-igh-red" />
                  Tax Calculators & Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button 
                    variant="outline" 
                    className="w-full justify-between"
                    onClick={() => window.open('https://www.irs.gov/individuals/tax-withholding-estimator', '_blank')}
                  >
                    <span>Withholding Calculator</span>
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-between"
                    onClick={() => window.open('https://www.irs.gov/businesses/small-businesses-self-employed/estimated-tax', '_blank')}
                  >
                    <span>Estimated Tax Calculator</span>
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-between"
                    onClick={() => window.open('https://www.irs.gov/payments', '_blank')}
                  >
                    <span>IRS Direct Pay</span>
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-between"
                    onClick={() => window.open('https://www.ftb.ca.gov/pay/', '_blank')}
                  >
                    <span>CA State Payments</span>
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Tools Section */}
      <section id="business-tools" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Business Tools & Templates</h2>
            <p className="text-xl text-gray-600">Downloadable resources to help manage your business finances</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <FileText className="text-igh-blue w-10 h-10 mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Business Setup Checklist</h3>
                <p className="text-gray-600 text-sm mb-4">Complete guide for starting your business the right way</p>
                <Button className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Calculator className="text-igh-red w-10 h-10 mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Expense Tracking Template</h3>
                <p className="text-gray-600 text-sm mb-4">Excel template for tracking business expenses</p>
                <Button className="w-full bg-igh-red hover:bg-igh-red/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download Excel
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Calendar className="text-igh-blue w-10 h-10 mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Payroll Calendar 2024</h3>
                <p className="text-gray-600 text-sm mb-4">Important payroll dates and deadlines</p>
                <Button className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <FileText className="text-igh-red w-10 h-10 mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Invoice Template</h3>
                <p className="text-gray-600 text-sm mb-4">Professional invoice template for your business</p>
                <Button className="w-full bg-igh-red hover:bg-igh-red/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <Building className="text-igh-blue w-10 h-10 mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Business Entity Guide</h3>
                <p className="text-gray-600 text-sm mb-4">Choosing between LLC, S-Corp, and C-Corp</p>
                <Button className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download Guide
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <DollarSign className="text-igh-red w-10 h-10 mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Tax Deduction Checklist</h3>
                <p className="text-gray-600 text-sm mb-4">Comprehensive list of business tax deductions</p>
                <Button className="w-full bg-igh-red hover:bg-igh-red/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download Checklist
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tax Education Section */}
      <section id="tax-education" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Tax Education Center</h2>
            <p className="text-xl text-gray-600">Stay informed with our comprehensive tax education resources</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-igh-gray">
                  <BookOpen className="w-6 h-6 mr-2 text-igh-blue" />
                  Tax Articles & Guides
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-b pb-3">
                    <h4 className="font-semibold text-igh-gray mb-1">Understanding Tax Deductions vs. Credits</h4>
                    <p className="text-sm text-gray-600">Learn the difference and maximize your tax savings</p>
                  </div>
                  <div className="border-b pb-3">
                    <h4 className="font-semibold text-igh-gray mb-1">Small Business Tax Planning Strategies</h4>
                    <p className="text-sm text-gray-600">Year-round strategies to minimize your tax liability</p>
                  </div>
                  <div className="border-b pb-3">
                    <h4 className="font-semibold text-igh-gray mb-1">Retirement Account Tax Benefits</h4>
                    <p className="text-sm text-gray-600">401(k), IRA, and other retirement savings strategies</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-igh-gray mb-1">Tax Law Changes for 2024</h4>
                    <p className="text-sm text-gray-600">What's new and how it affects your taxes</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-igh-gray">
                  <HelpCircle className="w-6 h-6 mr-2 text-igh-red" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-b pb-3">
                    <h4 className="font-semibold text-igh-gray mb-1">When should I make quarterly tax payments?</h4>
                    <p className="text-sm text-gray-600">Guidelines for estimated tax payments and due dates</p>
                  </div>
                  <div className="border-b pb-3">
                    <h4 className="font-semibold text-igh-gray mb-1">What's the difference between employee and contractor?</h4>
                    <p className="text-sm text-gray-600">Classification rules and tax implications</p>
                  </div>
                  <div className="border-b pb-3">
                    <h4 className="font-semibold text-igh-gray mb-1">How do I integrate QuickBooks with tax preparation?</h4>
                    <p className="text-sm text-gray-600">Best practices for bookkeeping and tax prep integration</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-igh-gray mb-1">What records should I keep for taxes?</h4>
                    <p className="text-sm text-gray-600">Document retention guidelines and best practices</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <BookOpen className="text-igh-blue w-10 h-10 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Tax Glossary</h3>
                <p className="text-gray-600 text-sm mb-4">Definitions of common tax terms and concepts</p>
                <Button variant="outline" className="text-igh-blue border-igh-blue">
                  Browse Terms
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <ExternalLink className="text-igh-red w-10 h-10 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">IRS Publications</h3>
                <p className="text-gray-600 text-sm mb-4">Direct links to relevant IRS publications and forms</p>
                <Button 
                  variant="outline" 
                  className="text-igh-red border-igh-red"
                  onClick={() => window.open('https://www.irs.gov/forms-pubs', '_blank')}
                >
                  View Publications
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-6">
                <GraduationCap className="text-igh-blue w-10 h-10 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-igh-gray mb-2">Webinars & Workshops</h3>
                <p className="text-gray-600 text-sm mb-4">Upcoming educational events and recorded sessions</p>
                <Button variant="outline" className="text-igh-blue border-igh-blue">
                  View Schedule
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-igh-blue py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsletterSignup />
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Quick Access</h2>
            <p className="text-xl text-gray-600">Essential links and resources for our clients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2 border-igh-blue text-igh-blue hover:bg-igh-blue hover:text-white"
              onClick={() => window.open('https://sa.www4.irs.gov/secureaccess/ui/', '_blank')}
            >
              <ExternalLink className="w-6 h-6" />
              <span>IRS Online Account</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2 border-igh-red text-igh-red hover:bg-igh-red hover:text-white"
              onClick={() => window.open('https://www.ftb.ca.gov/', '_blank')}
            >
              <ExternalLink className="w-6 h-6" />
              <span>CA State Portal</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2 border-igh-blue text-igh-blue hover:bg-igh-blue hover:text-white"
              onClick={() => {
                const element = document.getElementById('contact-form');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <FileText className="w-6 h-6" />
              <span>Secure File Upload</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center space-y-2 border-igh-red text-igh-red hover:bg-igh-red hover:text-white"
              onClick={() => {
                const element = document.getElementById('contact-form');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <Clock className="w-6 h-6" />
              <span>Book Appointment</span>
            </Button>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
}
