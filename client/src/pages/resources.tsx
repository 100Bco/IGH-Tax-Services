import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Building,
  MapPin,
  AlertCircle
} from "lucide-react";

// State tax payment portals data from Excel
const statePortals = [
  { state: "Alabama", url: "https://myalabamataxes.gov/_/" },
  { state: "Alaska", url: "No state income tax" },
  { state: "Arizona", url: "https://aztaxes.gov/_/" },
  { state: "Arkansas", url: "https://www.ark.org/atap/_/" },
  { state: "California", url: "https://webapp.ftb.ca.gov/esrv/" },
  { state: "Colorado", url: "https://www.colorado.gov/revenueonline/_/" },
  { state: "Connecticut", url: "https://drsindividual.ct.gov/AUT/welcomeindividual.aspx" },
  { state: "Delaware", url: "https://dorfiletaxes.delaware.gov/TIN/" },
  { state: "Florida", url: "No state income tax" },
  { state: "Georgia", url: "https://gtc.dor.ga.gov/_/" },
  { state: "Hawaii", url: "https://hitax.hawaii.gov/_/" },
  { state: "Idaho", url: "https://tax.idaho.gov/pls/portal/PORTAL_TAX.LOGIN" },
  { state: "Illinois", url: "https://www2.illinois.gov/rev/myTax/Pages/default.aspx" },
  { state: "Indiana", url: "https://www.in.gov/dor/online-services/intime-tax-system/" },
  { state: "Iowa", url: "https://idr.iowa.gov/individual-income-tax/payment-methods" },
  { state: "Kansas", url: "https://www.kdor.ks.gov/Apps/kcsc/login.aspx" },
  { state: "Kentucky", url: "https://kyonline.ky.gov/_/" },
  { state: "Louisiana", url: "https://eservices.revenue.louisiana.gov/LaISP/_/" },
  { state: "Maine", url: "https://www1.maine.gov/online/index.html" },
  { state: "Maryland", url: "https://interactive.marylandtaxes.gov/Individuals/ITaxBillFileReturn/default.aspx" },
  { state: "Massachusetts", url: "https://mtc.dor.state.ma.us/mtc/_/" },
  { state: "Michigan", url: "https://www.michigan.gov/treasury/account-services" },
  { state: "Minnesota", url: "https://www.mndor.state.mn.us/tp/pay/_/" },
  { state: "Mississippi", url: "https://www.dor.ms.gov/electronic-services" },
  { state: "Missouri", url: "https://dor.mo.gov/business/individual/file-pay/" },
  { state: "Montana", url: "https://tap.dor.mt.gov/_/" },
  { state: "Nebraska", url: "https://www.nebraska.gov/apps-dor-www/eserv/" },
  { state: "Nevada", url: "No state income tax" },
  { state: "New Hampshire", url: "https://www.revenue.nh.gov/e-services/" },
  { state: "New Jersey", url: "https://www16.state.nj.us/NJ_WEBAPPS/NJBGS_DirectPay/jsp/ProceedToPayment.jsp" },
  { state: "New Mexico", url: "https://tap.state.nm.us/tap/_/" },
  { state: "New York", url: "https://www.tax.ny.gov/pay/all/default.htm" },
  { state: "North Carolina", url: "https://www.dornc.com/eservices/" },
  { state: "North Dakota", url: "https://apps.nd.gov/tax/ifile/" },
  { state: "Ohio", url: "https://individual.tax.ohio.gov/ohio-individual/_/" },
  { state: "Oklahoma", url: "https://oktap.tax.ok.gov/OkTAP/_/" },
  { state: "Oregon", url: "https://revenue.oregon.gov/revenue-online/" },
  { state: "Pennsylvania", url: "https://www.revenue.pa.gov/OnlineServices/Pages/default.aspx" },
  { state: "Rhode Island", url: "https://www.ri.gov/taxation/misc/online.php" },
  { state: "South Carolina", url: "https://mydorway.dor.sc.gov/_/" },
  { state: "South Dakota", url: "No state income tax" },
  { state: "Tennessee", url: "https://tntap.tn.gov/eservices/_/" },
  { state: "Texas", url: "No state income tax" },
  { state: "Utah", url: "https://tap.tax.utah.gov/TaxExpress/_/" },
  { state: "Vermont", url: "https://myvtax.vermont.gov/_/" },
  { state: "Virginia", url: "https://www.tax.virginia.gov/payments" },
  { state: "Washington", url: "https://dor.wa.gov/file-pay-taxes/file-or-amend-my-return/payment-methods" },
  { state: "Washington DC", url: "https://mytax.dc.gov/_/" },
  { state: "West Virginia", url: "https://mytaxes.wvtax.gov/_/" },
  { state: "Wisconsin", url: "https://www.revenue.wi.gov/Pages/OnlineServices/Pay.aspx" },
  { state: "Wyoming", url: "https://revenue.wyo.gov/" }
];

// Important tax dates from official tax calendar
const taxDates = [
  {
    date: "2025-01-15",
    title: "Q4 Estimated Tax & Q4 Payroll Tax",
    business: true,
    individual: true,
    description: "Q4 Estimated Tax (Business & Individual), Q4 Payroll Tax (Business)"
  },
  {
    date: "2025-01-31",
    title: "Issue W2s & 1099s",
    business: true,
    individual: false,
    description: "Issue W2s & 1099s (Business)"
  },
  {
    date: "2025-03-15",
    title: "S-Corporation & Partnership Tax Returns",
    business: true,
    individual: false,
    description: "S-Corporation Tax Return (Business), Partnership Tax Return (Business)"
  },
  {
    date: "2025-04-15",
    title: "Individual, C-Corporation & Trust Tax Returns",
    business: true,
    individual: true,
    description: "Individual Tax Return (Individual), C Corporation Tax Return (Business), Trust Tax Return (Business), Q1 Estimated Tax (Business & Individual), Q1 Payroll Tax (Business), Tax Balance Due (Individual), IRA / Roth IRA Contribution (Individual)"
  },
  {
    date: "2025-05-15",
    title: "Non-profit Tax Return",
    business: true,
    individual: false,
    description: "Non-profit Tax Return (Business)"
  },
  {
    date: "2025-07-15",
    title: "Q2 Estimated Tax & Q2 Payroll Tax",
    business: true,
    individual: true,
    description: "Q2 Estimated Tax (Business & Individual), Q2 Payroll Tax (Business)"
  },
  {
    date: "2025-09-15",
    title: "S-Corporation & Partnership Extension Deadline",
    business: true,
    individual: false,
    description: "S-Corporation with Extension Deadline (Business), Partnership with Extension Deadline (Business)"
  },
  {
    date: "2025-10-15",
    title: "Individual & C-Corporation Extension Deadline",
    business: true,
    individual: true,
    description: "Individual Tax with Extension Deadline (Individual), C Corporation with Extension Deadline (Business), Q3 Estimated Tax (Business & Individual), Q3 Payroll Tax (Business)"
  },
  {
    date: "2025-11-15",
    title: "Non-profit Extension Deadline",
    business: true,
    individual: false,
    description: "Non-profit with Extension Deadline (Business)"
  },
  {
    date: "2025-12-31",
    title: "Employee 401K Contribution",
    business: false,
    individual: true,
    description: "Employee 401K Contribution (Individual)"
  }
];

export default function Resources() {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getMonthsUntilDate = (dateString: string) => {
    const targetDate = new Date(dateString);
    const today = new Date();
    const monthsDiff = (targetDate.getFullYear() - today.getFullYear()) * 12 + 
                      (targetDate.getMonth() - today.getMonth());
    return monthsDiff;
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-igh-navy text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-white tracking-wide">
              TAX RESOURCES HUB
            </h1>
            <p className="font-body text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white">
              Essential tools, payment portals, and tax calendar to keep you organized and compliant
            </p>
          </div>
        </div>
      </section>

      {/* Main Resources Tabs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="portals" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="portals" className="text-sm md:text-base">Payment Portals</TabsTrigger>
              <TabsTrigger value="calendar" className="text-sm md:text-base">Tax Calendar</TabsTrigger>
              <TabsTrigger value="tools" className="text-sm md:text-base">Tools & Calculators</TabsTrigger>
              <TabsTrigger value="education" className="text-sm md:text-base">Tax Education</TabsTrigger>
            </TabsList>

            {/* State Payment Portals Tab */}
            <TabsContent value="portals">
              <div className="mb-8">
                <h2 className="font-heading text-3xl font-bold text-igh-deep-blue mb-4 tracking-wide">STATE TAX PAYMENT PORTALS</h2>
                <p className="font-body text-lg text-igh-navy mb-8">Direct links to all state tax payment systems for quick and secure tax payments.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {statePortals.map((portal, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <MapPin className="text-igh-navy w-5 h-5 mr-2" />
                          <span className="font-medium text-igh-deep-blue">{portal.state}</span>
                        </div>
                        {portal.url === "No state income tax" ? (
                          <span className="font-body text-sm text-igh-navy italic">No income tax</span>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(portal.url, '_blank')}
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium"
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Pay
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start">
                  <AlertCircle className="text-blue-600 w-6 h-6 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Important Note</h3>
                    <p className="text-blue-800">
                      Always verify payment information on official state websites. Links are provided for convenience but may change. 
                      Contact our office if you need assistance with state tax payments.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Tax Calendar Tab */}
            <TabsContent value="calendar">
              <div className="mb-8">
                <h2 className="font-heading text-3xl font-bold text-igh-deep-blue mb-4 tracking-wide">2025 IMPORTANT TAX DATES</h2>
                <p className="font-body text-lg text-igh-navy mb-8">Stay on top of all tax deadlines with our comprehensive calendar.</p>
              </div>

              <div className="space-y-4">
                {taxDates.map((taxDate, index) => {
                  const monthsUntil = getMonthsUntilDate(taxDate.date);
                  const isUpcoming = monthsUntil >= 0 && monthsUntil <= 3;
                  
                  return (
                    <Card key={index} className={`border-l-4 ${isUpcoming ? 'border-igh-gold bg-yellow-50' : 'border-igh-navy'}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center">
                            <Calendar className={`w-6 h-6 mr-3 ${isUpcoming ? 'text-igh-gold' : 'text-igh-navy'}`} />
                            <h3 className="font-subheading text-xl font-semibold text-igh-deep-blue tracking-wide">{taxDate.title}</h3>
                          </div>
                          <div className="text-right">
                            <div className={`font-heading font-bold text-lg ${isUpcoming ? 'text-igh-gold' : 'text-igh-navy'}`}>
                              {formatDate(taxDate.date)}
                            </div>
                            {isUpcoming && (
                              <span className="font-body text-sm text-igh-gold font-medium">Upcoming!</span>
                            )}
                          </div>
                        </div>
                        
                        <p className="font-body text-igh-navy mb-3">{taxDate.description}</p>
                        
                        <div className="flex gap-2">
                          {taxDate.business && (
                            <span className="px-3 py-1 bg-igh-blue text-white text-xs rounded-full">Business</span>
                          )}
                          {taxDate.individual && (
                            <span className="px-3 py-1 bg-igh-red text-white text-xs rounded-full">Individual</span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            {/* Tools & Calculators Tab */}
            <TabsContent value="tools">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Tax Tools & Calculators</h2>
                <p className="text-lg text-gray-700 mb-8">Helpful tools to estimate taxes, plan payments, and stay organized.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Search className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Refund Tracker</h3>
                    <p className="text-gray-700 text-sm mb-4">Check your federal and state refund status</p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open('https://www.irs.gov/refunds', '_blank')}
                    >
                      Track Federal Refund
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Calculator className="text-igh-red w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Tax Calculator</h3>
                    <p className="text-gray-700 text-sm mb-4">Estimate your federal tax liability</p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open('https://www.irs.gov/help/ita', '_blank')}
                    >
                      Calculate Taxes
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <DollarSign className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Portal</h3>
                    <p className="text-gray-700 text-sm mb-4">Make federal tax payments online</p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open('https://www.irs.gov/payments', '_blank')}
                    >
                      Make Payment
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <FileText className="text-igh-red w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Tax Forms</h3>
                    <p className="text-gray-700 text-sm mb-4">Download current and prior year forms</p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open('https://www.irs.gov/forms-instructions', '_blank')}
                    >
                      Get Forms
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Building className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Tools</h3>
                    <p className="text-gray-700 text-sm mb-4">EIN applications and business resources</p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open('https://www.irs.gov/businesses', '_blank')}
                    >
                      Business Resources
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Clock className="text-igh-red w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Extension Request</h3>
                    <p className="text-gray-700 text-sm mb-4">Request filing extensions online</p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open('https://www.irs.gov/forms-instructions/about-form-4868', '_blank')}
                    >
                      Request Extension
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tax Education Tab */}
            <TabsContent value="education">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Tax Education & Resources</h2>
                <p className="text-lg text-gray-700 mb-8">Learn about tax strategies, changes, and best practices.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="text-igh-blue w-6 h-6 mr-2" />
                      Tax Education Center
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-center">
                        <BookOpen className="text-igh-blue w-4 h-4 mr-2" />
                        <span>Understanding Tax Deductions</span>
                      </li>
                      <li className="flex items-center">
                        <BookOpen className="text-igh-blue w-4 h-4 mr-2" />
                        <span>Retirement Planning & Taxes</span>
                      </li>
                      <li className="flex items-center">
                        <BookOpen className="text-igh-blue w-4 h-4 mr-2" />
                        <span>Small Business Tax Guide</span>
                      </li>
                      <li className="flex items-center">
                        <BookOpen className="text-igh-blue w-4 h-4 mr-2" />
                        <span>Investment Tax Strategies</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <HelpCircle className="text-igh-red w-6 h-6 mr-2" />
                      Frequently Asked Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-center">
                        <HelpCircle className="text-igh-red w-4 h-4 mr-2" />
                        <span>When should I file my taxes?</span>
                      </li>
                      <li className="flex items-center">
                        <HelpCircle className="text-igh-red w-4 h-4 mr-2" />
                        <span>What documents do I need?</span>
                      </li>
                      <li className="flex items-center">
                        <HelpCircle className="text-igh-red w-4 h-4 mr-2" />
                        <span>How to maximize my refund?</span>
                      </li>
                      <li className="flex items-center">
                        <HelpCircle className="text-igh-red w-4 h-4 mr-2" />
                        <span>What if I owe taxes?</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <NewsletterSignup />
      <ContactForm />
      <Footer />
    </div>
  );
}