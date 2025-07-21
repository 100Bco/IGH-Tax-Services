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
  AlertCircle,
  Upload
} from "lucide-react";

// State tax payment portals data from official sources
const statePortals = [
  { state: "Alabama", url: "https://myalabamataxes.alabama.gov/tap/_/#1" },
  { state: "Alaska", url: "https://online-tax.alaska.gov/atp/webdoc/_/" },
  { state: "Arizona", url: "https://azdor.gov/make-payment-online" },
  { state: "Arkansas", url: "https://atap.arkansas.gov/_/#2" },
  { state: "California", url: "https://www.ftb.ca.gov/pay/index.html" },
  { state: "Colorado", url: "https://tax.colorado.gov/pay" },
  { state: "Connecticut", url: "https://portal.ct.gov/drs" },
  { state: "Delaware", url: "https://revenue.delaware.gov/payment/" },
  { state: "Florida", url: "https://floridarevenue.com/taxes/eservices/Pages/filepay.aspx" },
  { state: "Georgia", url: "https://gtc.dor.ga.gov/_/" },
  { state: "Hawaii", url: "https://hitax.hawaii.gov/_/#0" },
  { state: "Idaho", url: "https://tax.idaho.gov/online-services/e-pay/" },
  { state: "Illinois", url: "https://tax.illinois.gov/programs/electronicservices.html" },
  { state: "Indiana", url: "https://www.in.gov/dor/i-am-a/individual/payments-and-billing/" },
  { state: "Iowa", url: "https://revenue.iowa.gov/taxes/make-payment" },
  { state: "Kansas", url: "https://www.ksrevenue.gov/taxpayment.html" },
  { state: "Kentucky", url: "https://epayment.ky.gov/epay" },
  { state: "Louisiana", url: "https://revenue.louisiana.gov/file-pay-online/" },
  { state: "Maine", url: "https://www.maine.gov/revenue/" },
  { state: "Maryland", url: "https://interactive.marylandtaxes.gov/Individuals/Payment/" },
  { state: "Massachusetts", url: "https://mtc.dor.state.ma.us/mtc/_/" },
  { state: "Michigan", url: "https://www.michigan.gov/taxes" },
  { state: "Minnesota", url: "https://www.revenue.state.mn.us/make-payment" },
  { state: "Mississippi", url: "https://www.dor.ms.gov/e-services/make-online-tax-payments" },
  { state: "Missouri", url: "https://dor.mo.gov/taxation/individual/pay-online.html" },
  { state: "Montana", url: "https://tap.dor.mt.gov/_/" },
  { state: "Nebraska", url: "https://revenue.nebraska.gov/businesses/make-payment-only" },
  { state: "Nevada", url: "https://tax.nv.gov/file-pay-taxes/returns-payments-credits-and-refunds/" },
  { state: "New Hampshire", url: "https://gtc.revenue.nh.gov/TAP/_/" },
  { state: "New Jersey", url: "https://www.nj.gov/treasury/taxation/payments-notices.shtml" },
  { state: "New Mexico", url: "https://tap.state.nm.us/TAP/_/" },
  { state: "New York", url: "https://www.tax.ny.gov/pay/" },
  { state: "North Carolina", url: "https://www.ncdor.gov/file-pay/collections/payment-options" },
  { state: "North Dakota", url: "https://apps.nd.gov/tax/tap/_/" },
  { state: "Ohio", url: "https://tax.ohio.gov/individual/pay-now-landing" },
  { state: "Oklahoma", url: "https://oktap.tax.ok.gov/oktap/web/_/" },
  { state: "Oregon", url: "https://www.oregon.gov/dor/pages/payments.aspx" },
  { state: "Pennsylvania", url: "https://www.pa.gov/agencies/revenue/make-a-payment.html" },
  { state: "Rhode Island", url: "https://tax.ri.gov/online-services/make-payment-online" },
  { state: "South Carolina", url: "https://dor.sc.gov/mydorway" },
  { state: "South Dakota", url: "https://dor.sd.gov/businesses/taxes/sales-use-tax/filing-and-paying-taxes-online-help/" },
  { state: "Tennessee", url: "https://tntap.tn.gov/eservices/_/" },
  { state: "Texas", url: "https://comptroller.texas.gov/taxes/file-pay/" },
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
    description: "Q4 estimated tax payments and Q4 payroll tax deposits due"
  },
  {
    date: "2025-01-31",
    title: "Issue W2s & 1099s",
    business: true,
    individual: false,
    description: "Employers must provide W-2s and 1099s to employees and contractors"
  },
  {
    date: "2025-03-15",
    title: "S-Corporation & Partnership Tax Returns",
    business: true,
    individual: false,
    description: "S-Corporation and Partnership tax return filing deadline"
  },
  {
    date: "2025-04-15",
    title: "Multiple Tax Deadlines",
    business: true,
    individual: true,
    description: "Individual Tax Return, C Corporation Tax Return, Trust Tax Return, Q1 Estimated Tax, Q1 Payroll Tax, Tax Balance Due, IRA/Roth IRA Contribution"
  },
  {
    date: "2025-05-15",
    title: "Non-profit Tax Return",
    business: true,
    individual: false,
    description: "Non-profit organization tax return filing deadline"
  },
  {
    date: "2025-07-15",
    title: "Q2 Estimated Tax & Q2 Payroll Tax",
    business: true,
    individual: false,
    description: "Q2 estimated tax payments and Q2 payroll tax deposits due"
  },
  {
    date: "2025-09-15",
    title: "S-Corporation & Partnership Extension Deadline",
    business: true,
    individual: false,
    description: "S-Corporation and Partnership tax returns with extension filing deadline"
  },
  {
    date: "2025-10-15",
    title: "Extension Deadlines & Q3 Payments",
    business: true,
    individual: true,
    description: "Individual Tax with Extension Deadline, C Corporation with Extension Deadline, Q3 Estimated Tax, Q3 Payroll Tax"
  },
  {
    date: "2025-11-15",
    title: "Non-profit Extension Deadline",
    business: true,
    individual: false,
    description: "Non-profit organization tax returns with extension filing deadline"
  },
  {
    date: "2025-12-31",
    title: "Employee 401K Contribution",
    business: true,
    individual: false,
    description: "Final deadline for employee 401K contributions for the tax year"
  }
];

export default function Resources() {
  const formatDate = (dateString: string) => {
    // Parse the date string as UTC to avoid timezone issues
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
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

      {/* Client Portal Buttons */}
      <section className="py-16 bg-igh-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Client Portal Login */}
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-igh-navy/20">
              <CardContent className="p-8">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-igh-navy rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building className="text-white w-8 h-8" />
                  </div>
                  <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-2">Client Portal Login</h3>
                  <p className="font-body text-igh-navy mb-6">Access your secure client portal to view documents and communicate with our team</p>
                </div>
                <Button 
                  onClick={() => window.open('https://www.ighservices.taxdome.com', '_blank')}
                  className="bg-igh-navy hover:bg-igh-navy/90 text-white font-medium w-full"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Access Portal
                </Button>
              </CardContent>
            </Card>

            {/* Secured File Upload */}
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-igh-gold/20">
              <CardContent className="p-8">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-igh-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="text-igh-navy w-8 h-8" />
                  </div>
                  <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-2">Secured File Upload</h3>
                  <p className="font-body text-igh-navy mb-6">Safely upload your tax documents through our encrypted file transfer system</p>
                </div>
                <Button 
                  onClick={() => window.open('https://www.encyro.com/ighservices', '_blank')}
                  className="bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium w-full"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Files
                </Button>
              </CardContent>
            </Card>

            {/* Schedule Appointment */}
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-igh-navy/20">
              <CardContent className="p-8">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-igh-navy rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="text-white w-8 h-8" />
                  </div>
                  <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-2">Schedule Appointment</h3>
                  <p className="font-body text-igh-navy mb-6">Book a consultation with our tax professionals at your convenience</p>
                </div>
                <Button 
                  onClick={() => window.open('https://calendly.com/ighservices/connection', '_blank')}
                  className="bg-igh-navy hover:bg-igh-navy/90 text-white font-medium w-full"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Resources Tabs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="federal" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="federal" className="text-sm md:text-base">Federal Tax</TabsTrigger>
              <TabsTrigger value="state" className="text-sm md:text-base">State Tax</TabsTrigger>
              <TabsTrigger value="calendar" className="text-sm md:text-base">Tax Calendar</TabsTrigger>
              <TabsTrigger value="templates" className="text-sm md:text-base">Letters & Templates</TabsTrigger>
            </TabsList>

            {/* Federal Tax Tab */}
            <TabsContent value="federal">
              {/* Federal Section */}
              <div className="mb-12">
                <h2 className="font-heading text-3xl font-bold text-igh-deep-blue mb-4 tracking-wide">FEDERAL TAX SERVICES</h2>
                <p className="font-body text-lg text-igh-navy mb-8">Official IRS services for federal tax payments and refund tracking.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                  {/* Tax Payment Button */}
                  <Card className="text-center hover:shadow-lg transition-all duration-300 border-igh-navy/20">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <div className="w-16 h-16 bg-igh-navy rounded-full flex items-center justify-center mx-auto mb-4">
                          <DollarSign className="text-white w-8 h-8" />
                        </div>
                        <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-2">Tax Payment</h3>
                        <p className="font-body text-igh-navy mb-6">Make secure federal tax payments directly to the IRS</p>
                      </div>
                      <Button 
                        onClick={() => window.open('https://www.irs.gov/payments', '_blank')}
                        className="bg-igh-navy hover:bg-igh-navy/90 text-white font-medium w-full"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Pay Federal Taxes
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Refund Status Button */}
                  <Card className="text-center hover:shadow-lg transition-all duration-300 border-igh-gold/20">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <div className="w-16 h-16 bg-igh-gold rounded-full flex items-center justify-center mx-auto mb-4">
                          <Search className="text-igh-navy w-8 h-8" />
                        </div>
                        <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-2">Refund Status</h3>
                        <p className="font-body text-igh-navy mb-6">Track your federal tax refund status with the IRS</p>
                      </div>
                      <Button 
                        onClick={() => window.open('https://www.irs.gov/wheres-my-refund', '_blank')}
                        className="bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium w-full"
                      >
                        <Search className="w-4 h-4 mr-2" />
                        Check Refund
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

            </TabsContent>

            {/* State Tax Tab */}
            <TabsContent value="state">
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

            {/* Letters & Templates Tab */}
            <TabsContent value="templates">
              <div className="mb-8">
                <h2 className="font-heading text-3xl font-bold text-igh-deep-blue mb-4 tracking-wide">LETTERS & TEMPLATES</h2>
                <p className="font-body text-lg text-igh-navy mb-8">Professional templates and forms for your tax and business needs.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Engagement Letters Section */}
                <div className="col-span-full">
                  <h3 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-6 tracking-wide">Engagement Letters</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Individual Tax Preparation Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Business Tax Preparation Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Bookkeeping & Payroll Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Tax Planning Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Tax Representation Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Tax Monitoring Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Contractor Engagement Letter</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Get Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Forms Section */}
                <div className="col-span-full">
                  <h3 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-6 tracking-wide">Forms</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="hover:shadow-lg transition-shadow border-igh-gold/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-gold w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Form 8332</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-gold border-igh-gold hover:bg-igh-gold hover:text-igh-navy font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-gold/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-gold w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Form 2553</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-gold border-igh-gold hover:bg-igh-gold hover:text-igh-navy font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-gold/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-gold w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Form 8821</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-gold border-igh-gold hover:bg-igh-gold hover:text-igh-navy font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-gold/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-gold w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Form 2848</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-gold border-igh-gold hover:bg-igh-gold hover:text-igh-navy font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Templates Section */}
                <div className="col-span-full">
                  <h3 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-6 tracking-wide">Templates</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Tax Organizer</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">SE Business Expense</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow border-igh-navy/20">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <FileText className="text-igh-navy w-6 h-6 mr-3" />
                            <span className="font-medium text-igh-deep-blue">Rental Expense</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-igh-navy border-igh-navy hover:bg-igh-navy hover:text-white font-medium ml-2"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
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