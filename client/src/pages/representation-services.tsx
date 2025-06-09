import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Award, CheckCircle, Phone, AlertTriangle } from "lucide-react";

export default function RepresentationServices() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20" style={{ backgroundColor: '#1f2937' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#ffffff' }}>
              IRS Issues? You're in Good Hands
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: '#ffffff' }}>
              Professional representation and resolution for all IRS and state tax matters
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                {/* Service 1 */}
                <div className="flex items-start space-x-4">
                  <div className="bg-igh-red text-white p-3 rounded-lg flex-shrink-0">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">IRS & State Audit Representation</h3>
                    <p className="text-gray-700">
                      Full advocacy during audits, prior file returns, documentation preparation, and representation before the IRS and state tax authorities.
                    </p>
                    <ul className="mt-3 text-gray-600 space-y-1">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Complete audit defense
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Document preparation and organization
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Professional representation at all meetings
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Service 2 */}
                <div className="flex items-start space-x-4">
                  <div className="bg-igh-blue text-white p-3 rounded-lg flex-shrink-0">
                    <Zap className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">Preemptive IRS Execution</h3>
                    <p className="text-gray-700">
                      Stop IRS action before it starts—analyze notices & respond proactively to prevent escalation and protect your assets.
                    </p>
                    <ul className="mt-3 text-gray-600 space-y-1">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                        Notice analysis and interpretation
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                        Proactive response strategies
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-blue w-4 h-4 mr-2" />
                        Asset protection planning
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Service 3 */}
                <div className="flex items-start space-x-4">
                  <div className="bg-igh-red text-white p-3 rounded-lg flex-shrink-0">
                    <Award className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">Enrolled Agent Expertise</h3>
                    <p className="text-gray-600">
                      Federally certified EA representation for Federal + CA state matters, providing the highest level of professional representation.
                    </p>
                    <ul className="mt-3 text-gray-600 space-y-1">
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Federal tax authority representation
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        California state representation
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="text-igh-red w-4 h-4 mr-2" />
                        Unlimited representation rights
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Button 
                  className="bg-igh-red hover:bg-igh-red/90 text-white px-8 py-4 text-lg font-semibold"
                  onClick={() => {
                    const element = document.getElementById('contact-form');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Request a Tax Audit Defender
                </Button>
              </div>
            </div>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-6">Why Choose Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-igh-blue w-6 h-6 flex-shrink-0" />
                    <p className="text-gray-600">EA-led representation avoids costly tax attorneys while providing the same level of authority</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-igh-blue w-6 h-6 flex-shrink-0" />
                    <p className="text-gray-600">Proactive: We anticipate and prevent issues before escalations occur</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-igh-blue w-6 h-6 flex-shrink-0" />
                    <p className="text-gray-600">We speak audit—your advocate at every step of the process</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-igh-blue w-6 h-6 flex-shrink-0" />
                    <p className="text-gray-600">Extensive experience with IRS procedures and state tax authorities</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Contact Section */}
      <section className="bg-igh-red text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AlertTriangle className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Received an IRS Notice?</h2>
            <p className="text-xl mb-8 opacity-90">
              Don't wait—time is critical when dealing with IRS matters. Contact us immediately for emergency assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-igh-red hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
                onClick={() => {
                  const element = document.getElementById('contact-form');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Get Emergency Help
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-igh-red px-8 py-3 text-lg font-semibold"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: (714) 266-6603
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Comprehensive Tax Resolution Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">Audit Defense Services</h3>
                <ul className="text-gray-600 space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Correspondence audit representation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Office audit representation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Field audit representation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Appeals process representation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Document preparation and organization
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">Tax Problem Resolution</h3>
                <ul className="text-gray-600 space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Back tax liability resolution
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Payment plan negotiations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Penalty and interest abatement
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Offers-in-compromise
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-red w-5 h-5 mr-3" />
                    Currently not collectible status
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">Collection Defense</h3>
                <ul className="text-gray-600 space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Wage garnishment release
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Bank levy release
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Asset seizure prevention
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Lien release and subordination
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-igh-blue w-5 h-5 mr-3" />
                    Collection due process hearings
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-gray mb-4">Professional Credentials</h3>
                <ul className="text-gray-600 space-y-3">
                  <li className="flex items-center">
                    <Award className="text-igh-red w-5 h-5 mr-3" />
                    Enrolled Agent (EA) certification
                  </li>
                  <li className="flex items-center">
                    <Award className="text-igh-red w-5 h-5 mr-3" />
                    IRS unlimited representation rights
                  </li>
                  <li className="flex items-center">
                    <Award className="text-igh-red w-5 h-5 mr-3" />
                    California state representation authority
                  </li>
                  <li className="flex items-center">
                    <Award className="text-igh-red w-5 h-5 mr-3" />
                    Continuing education compliance
                  </li>
                  <li className="flex items-center">
                    <Award className="text-igh-red w-5 h-5 mr-3" />
                    Professional ethics standards
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-igh-gray mb-4">Client Success Stories</h2>
            <p className="text-xl text-gray-600">Real results for real people facing serious tax challenges</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Business Tax Audit Victory</h3>
                <p className="text-gray-600 mb-4">
                  Successfully defended a business against a comprehensive IRS audit, resulting in no additional tax liability and full audit closure within 90 days.
                </p>
                <div className="bg-igh-blue text-white p-4 rounded-lg">
                  <p className="font-semibold">Result: $0 additional tax liability</p>
                  <p className="text-sm opacity-90">Originally facing $85,000 in potential assessments</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-igh-gray mb-4">Offer-in-Compromise Acceptance</h3>
                <p className="text-gray-600 mb-4">
                  Negotiated an offer-in-compromise that reduced a client's tax debt by 85%, allowing them to settle for a fraction of the original amount.
                </p>
                <div className="bg-igh-red text-white p-4 rounded-lg">
                  <p className="font-semibold">Result: 85% debt reduction</p>
                  <p className="text-sm opacity-90">From $120,000 to $18,000 settlement</p>
                </div>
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
