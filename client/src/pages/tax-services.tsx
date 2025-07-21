import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Calendar, Scale, Shield, BarChart3, Quote, CheckCircle, AlertTriangle, Clock } from "lucide-react";

export default function TaxServices() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-igh-navy text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-white tracking-wide">
              COMPLETE TAX SOLUTIONS
            </h1>
            <p className="font-body text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white">
              From preparation to planning, representation to monitoring—comprehensive tax services tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Tax Services Tabs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="preparation" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12 gap-1">
              <TabsTrigger value="preparation" className="text-xs md:text-base px-2 py-3">Tax Preparation</TabsTrigger>
              <TabsTrigger value="planning" className="text-xs md:text-base px-2 py-3">Tax Planning</TabsTrigger>
              <TabsTrigger value="representation" className="text-xs md:text-base px-2 py-3">Tax Representation</TabsTrigger>
              <TabsTrigger value="monitoring" className="text-xs md:text-base px-2 py-3">Tax Monitoring</TabsTrigger>
            </TabsList>

            {/* Tax Preparation Tab */}
            <TabsContent value="preparation">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <Card className="shadow-lg border-l-4 border-igh-navy">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <FileText className="text-igh-navy w-8 h-8 mr-3" />
                      <h3 className="font-subheading text-2xl font-semibold text-igh-deep-blue tracking-wide">INDIVIDUAL TAX RETURNS</h3>
                    </div>
                    <p className="font-body text-igh-navy mb-4">
                      Accurate federal and state filing with maximized deductions and credits.
                    </p>
                    <ul className="font-body text-igh-navy space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Personal and business returns
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Maximize deductions and credits
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Electronic filing available
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-l-4 border-igh-gold">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <BarChart3 className="text-igh-gold w-8 h-8 mr-3" />
                      <h3 className="font-subheading text-2xl font-semibold text-igh-deep-blue tracking-wide">BUSINESS TAX RETURNS</h3>
                    </div>
                    <p className="font-body text-igh-navy mb-4">
                      Comprehensive business tax preparation for all entity types.
                    </p>
                    <ul className="font-body text-igh-navy space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-gold w-4 h-4 mr-2" />
                        S-Corporation returns
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-gold w-4 h-4 mr-2" />
                        Partnership returns
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-gold w-4 h-4 mr-2" />
                        C-Corporation returns
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-gold w-4 h-4 mr-2" />
                        Non-profit returns
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tax Planning Tab */}
            <TabsContent value="planning">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <Card className="shadow-lg border-l-4 border-igh-blue">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <Calendar className="text-igh-blue w-8 h-8 mr-3" />
                      <h3 className="text-2xl font-semibold text-gray-900">Strategic Tax Planning</h3>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Year-round tax strategies to minimize your tax liability and maximize savings.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                        Quarterly estimated tax planning
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                        Retirement contribution strategies
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                        Business structure optimization
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-l-4 border-igh-red">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <BarChart3 className="text-igh-red w-8 h-8 mr-3" />
                      <h3 className="text-2xl font-semibold text-gray-900">Investment Tax Planning</h3>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Optimize your investment strategy for maximum tax efficiency.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Capital gains/loss harvesting
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        IRA and Roth conversion strategies
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Estate and gift tax planning
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tax Representation Tab */}
            <TabsContent value="representation">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <Card className="shadow-lg border-l-4 border-igh-navy">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <Shield className="text-igh-navy w-8 h-8 mr-3" />
                      <h3 className="font-subheading text-2xl font-semibold text-igh-deep-blue tracking-wide">IRS & STATE AUDIT DEFENSE</h3>
                    </div>
                    <p className="font-body text-igh-navy mb-4">
                      Complete representation during audits and tax disputes.
                    </p>
                    <ul className="font-body text-igh-navy space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Full audit representation
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Document preparation and organization
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Professional advocacy at all meetings
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-l-4 border-igh-gold">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <Scale className="text-igh-gold w-8 h-8 mr-3" />
                      <h3 className="font-subheading text-2xl font-semibold text-igh-deep-blue tracking-wide">TAX RESOLUTION SERVICES</h3>
                    </div>
                    <p className="font-body text-igh-navy mb-4">
                      Resolve tax problems, penalties, and payment issues.
                    </p>
                    <ul className="font-body text-igh-navy space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Installment agreement negotiations
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Offer in compromise submissions
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Penalty abatement requests
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tax Monitoring Tab */}
            <TabsContent value="monitoring">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <Card className="shadow-lg border-l-4 border-igh-navy">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <Clock className="text-igh-navy w-8 h-8 mr-3" />
                      <h3 className="font-subheading text-2xl font-semibold text-igh-deep-blue tracking-wide">YEAR-ROUND TAX MONITORING</h3>
                    </div>
                    <p className="font-body text-igh-navy mb-4">
                      Continuous oversight of your tax situation to prevent issues.
                    </p>
                    <ul className="font-body text-igh-navy space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Quarterly tax position reviews
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Estimated payment calculations
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Tax law change notifications
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-l-4 border-igh-gold">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <AlertTriangle className="text-igh-gold w-8 h-8 mr-3" />
                      <h3 className="font-subheading text-2xl font-semibold text-igh-deep-blue tracking-wide">COMPLIANCE MONITORING</h3>
                    </div>
                    <p className="font-body text-igh-navy mb-4">
                      Stay compliant with all tax obligations and deadlines.
                    </p>
                    <ul className="font-body text-igh-navy space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Filing deadline reminders
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Payroll tax monitoring
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-navy w-4 h-4 mr-2" />
                        Sales tax compliance tracking
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Why Choose IGH for Tax Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-igh-deep-blue mb-4 tracking-wide">
              WHY CHOOSE IGH FOR YOUR TAX NEEDS?
            </h2>
            <p className="font-body text-xl text-igh-navy max-w-3xl mx-auto">
              Our comprehensive approach ensures your tax obligations are handled professionally while maximizing your financial benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-igh-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accuracy Guaranteed</h3>
              <p className="text-gray-600">
                We stand behind our work with accuracy guarantees and error protection.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-igh-red text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Full Representation</h3>
              <p className="text-gray-600">
                Complete IRS and state representation for audits, disputes, and collections.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-igh-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Year-Round Support</h3>
              <p className="text-gray-600">
                Ongoing tax planning and monitoring to keep you compliant and optimized.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
}