import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, Users, TrendingUp, FileText, CheckCircle } from "lucide-react";

export default function BusinessServices() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20" style={{ backgroundColor: '#1f2937' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#ffffff' }}>
              Strategic CFO Services For Growing Businesses
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: '#ffffff' }}>
              Professional financial management and consulting to accelerate your business growth
            </p>
          </div>
        </div>
      </section>

      {/* Service Offerings */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Accounting & Bookkeeping */}
            <Card className="shadow-lg border-l-4 border-igh-red">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Calculator className="text-igh-red w-8 h-8 mr-3" />
                  <h3 className="text-2xl font-semibold text-gray-900">Accounting & Bookkeeping</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Weekly or monthly ledger management, reconciliations, payroll coordination.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Maintain clean, compliant books
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Regular financial reconciliations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Payroll coordination and management
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Monthly and quarterly reporting
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Payroll Services */}
            <Card className="shadow-lg border-l-4 border-igh-blue">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Users className="text-igh-blue w-8 h-8 mr-3" />
                  <h3 className="text-2xl font-semibold text-gray-900">Payroll Services</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Compliance with federal, state payroll & unemployment tax filings.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Federal & state compliance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Unemployment tax filings
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Tax payment reminders
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Employee benefit administration
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Business Consulting */}
            <Card className="shadow-lg border-l-4 border-igh-red">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <TrendingUp className="text-igh-red w-8 h-8 mr-3" />
                  <h3 className="text-2xl font-semibold text-gray-900">Business Consulting / CFO Services</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Forecasting, budgeting, tax structure optimization (LLC/S‑Corp, etc.).
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Financial forecasting and budgeting
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Entity structure optimization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Strategic financial planning
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Make informed decisions with regular insight
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Business Registration */}
            <Card className="shadow-lg border-l-4 border-igh-blue">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <FileText className="text-igh-blue w-8 h-8 mr-3" />
                  <h3 className="text-2xl font-semibold text-igh-gray">Business Registration & Renewal</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Entity formation, state filings, EIN assistance, renewal tracking.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Entity formation assistance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    EIN and state filing assistance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Renewal tracking and reminders
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Compliance monitoring
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              className="bg-igh-red hover:bg-igh-red/90 text-white px-8 py-4 text-lg font-semibold"
              onClick={() => {
                const element = document.getElementById('contact-form');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Explore Business Solutions
            </Button>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Why Professional Business Services Matter</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-blue text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Clean Books</h3>
                <p className="text-gray-600">
                  Maintain clean, compliant books that provide accurate financial insights for better decision-making.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-red text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Tax Compliance</h3>
                <p className="text-gray-600">
                  Know when and how much taxes to pay—we'll remind you and ensure timely compliance.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-blue text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Strategic Insights</h3>
                <p className="text-gray-600">
                  Make informed decisions with regular financial insight and strategic planning guidance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Add-On Resources */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Additional Resources</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">Business Set-Up Checklist</h3>
                <p className="text-gray-600 mb-6">
                  Download our comprehensive checklist to ensure you don't miss any critical steps when starting your business.
                </p>
                <Button className="bg-igh-blue hover:bg-igh-blue/90 text-white font-medium">
                  Download PDF →
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">Frequently Asked Questions</h3>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li>• Quarterly tax estimates guidance</li>
                  <li>• Employee vs. contractor classification</li>
                  <li>• QuickBooks integration support</li>
                  <li>• Business expense categorization</li>
                </ul>
                <Button className="bg-igh-red hover:bg-igh-red/90 text-white font-medium">
                  View FAQs →
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Service Benefits */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-igh-gray mb-6">CFO-Level Strategic Support</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Financial Forecasting</h3>
                  <p className="text-gray-600">
                    Develop accurate financial projections to guide business decisions and secure funding opportunities.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Cash Flow Management</h3>
                  <p className="text-gray-600">
                    Monitor and optimize cash flow to ensure your business maintains healthy liquidity for operations and growth.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Entity Structure Optimization</h3>
                  <p className="text-gray-600">
                    Evaluate and recommend the best business structure (LLC, S-Corp, C-Corp) for tax efficiency and operational needs.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-igh-gray mb-6">Operational Excellence</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Scalable Systems</h3>
                  <p className="text-gray-600">
                    Implement accounting and bookkeeping systems that grow with your business and support expansion.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Compliance Assurance</h3>
                  <p className="text-gray-600">
                    Stay compliant with all federal, state, and local regulations to avoid penalties and maintain good standing.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Performance Monitoring</h3>
                  <p className="text-gray-600">
                    Track key performance indicators and financial metrics to identify opportunities for improvement and growth.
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
