import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PieChart, PiggyBank, FileText, TrendingUp, CheckCircle } from "lucide-react";

export default function FinancialServices() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20" style={{ backgroundColor: '#1f2937' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#ffffff' }}>
              Smart Financial Planning Starts Here
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: '#ffffff' }}>
              Invest your dollars, not guesswork—gain clarity and control over your financial future
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Financial Analysis */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <PieChart className="text-igh-blue w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Financial Analysis</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  Profit/loss, cash flow review with KPI monitoring for comprehensive financial health assessment.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <p className="text-sm text-gray-600">
                    <strong>Why It's Important:</strong> Understand your financial health monthly or quarterly to make informed business decisions.
                  </p>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Monthly profit & loss analysis
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Cash flow monitoring
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    KPI tracking and reporting
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Debt Reduction */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <PiggyBank className="text-igh-red w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Debt Reduction</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Create custom snowball schedule to pay down debt faster using proven strategies.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <p className="text-sm text-gray-600">
                    <strong>Why It's Important:</strong> Free up cash flow and reduce interest costs to improve your financial position.
                  </p>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Custom debt payoff strategies
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Snowball method implementation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                    Interest cost optimization
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Financial Statements */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <FileText className="text-igh-blue w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Financial Statement Preparation</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  GAAP-style statements for banks, lenders, investors, and regulatory compliance.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <p className="text-sm text-gray-600">
                    <strong>Why It's Important:</strong> Present professional statements when raising capital or refinancing.
                  </p>
                </div>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    GAAP-compliant statements
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Investor-ready documents
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                    Bank and lender requirements
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              className="bg-igh-blue hover:bg-igh-blue/90 text-white px-8 py-4 text-lg font-semibold"
              onClick={() => {
                const element = document.getElementById('contact-form');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Get a Free Financial Health Check
            </Button>
          </div>
        </div>
      </section>

      {/* Value Promise */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">
              Invest Your Dollars, Not Guesswork
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Gain clarity and control over your financial future with data-driven insights and strategic planning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-blue text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Clear Financial Picture</h3>
                <p className="text-gray-600">
                  Get a comprehensive view of your financial health with detailed analysis and regular monitoring.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-red text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <PiggyBank className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Debt-Free Strategy</h3>
                <p className="text-gray-600">
                  Implement proven debt reduction strategies that save money and accelerate your path to financial freedom.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg">
              <CardContent className="p-8">
                <div className="bg-igh-blue text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <FileText className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Professional Documentation</h3>
                <p className="text-gray-600">
                  Access professional-grade financial statements that open doors to funding and investment opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Financial Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-igh-gray mb-6">Comprehensive Financial Analysis</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Cash Flow Management</h3>
                  <p className="text-gray-600">
                    Track and optimize cash inflows and outflows to ensure healthy liquidity and identify potential cash crunches before they occur.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Performance Metrics</h3>
                  <p className="text-gray-600">
                    Monitor key performance indicators including profit margins, ROI, debt-to-equity ratios, and other critical financial metrics.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Trend Analysis</h3>
                  <p className="text-gray-600">
                    Identify financial trends and patterns to make informed decisions about future investments, expenses, and growth opportunities.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-igh-gray mb-6">Strategic Debt Management</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Debt Prioritization</h3>
                  <p className="text-gray-600">
                    Analyze all debts and create a strategic payoff plan that minimizes interest costs and maximizes cash flow benefits.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Refinancing Opportunities</h3>
                  <p className="text-gray-600">
                    Identify opportunities to refinance existing debt at better terms to reduce monthly payments and total interest costs.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-igh-gray mb-2">Credit Optimization</h3>
                  <p className="text-gray-600">
                    Develop strategies to improve credit scores and access better financing terms for future borrowing needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Statement Benefits */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Professional Financial Statements</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              GAAP-compliant financial statements that meet the highest professional standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">For Banks & Lenders</h3>
                <ul className="text-gray-600 space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Loan application support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Line of credit establishment
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Refinancing documentation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Credit facility reviews
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">For Investors & Partners</h3>
                <ul className="text-gray-600 space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Investment presentations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Partnership negotiations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Due diligence support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Acquisition documentation
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
}
