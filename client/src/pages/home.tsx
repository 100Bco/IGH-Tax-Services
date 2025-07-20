import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SectionReveal } from "@/components/ui/section-reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FloatingElements } from "@/components/ui/floating-elements";
import { FAQSection } from "@/components/ui/faq-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Calculator, 
  Briefcase, 
  TrendingUp, 
  Gavel, 
  Shield, 
  MapPin, 
  Trophy,
  FileText,
  Calendar,
  Scale,
  Quote,
  Users,
  DollarSign,
  Award,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white smooth-scroll">
      <Navigation />
      
      {/* Hero Section with Asymmetric Layout */}
      <section className="relative bg-igh-navy text-white py-20 lg:py-32 overflow-hidden">
        <FloatingElements />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="animate-fade-in">
                <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white tracking-wide">
                  COMPREHENSIVE FINANCIAL & TAX SERVICES
                </h1>
                <p className="font-subheading text-xl md:text-3xl font-medium mb-8 animate-slide-up text-igh-gold" style={{ animationDelay: '200ms' }}>
                  Tailored to Your Goals
                </p>
                <p className="font-body text-lg md:text-xl mb-12 animate-slide-up text-white" style={{ animationDelay: '400ms' }}>
                  We handle everything—preparation, planning, resolution—so you can focus on what matters.
                </p>
                
                {/* Statistics Row */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12 animate-scale-in" style={{ animationDelay: '600ms' }}>
                  <div className="text-center">
                    <div className="font-heading text-3xl md:text-4xl font-bold text-igh-gold">
                      <AnimatedCounter end={17} suffix="M+" prefix="$" />
                    </div>
                    <div className="font-body text-sm md:text-base text-white">Saved for Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="font-heading text-3xl md:text-4xl font-bold text-white">
                      <AnimatedCounter end={500} suffix="+" />
                    </div>
                    <div className="font-body text-sm md:text-base text-white">Happy Clients</div>
                  </div>
                  <div className="text-center col-span-2 md:col-span-1">
                    <div className="font-heading text-3xl md:text-4xl font-bold text-igh-gold">
                      <AnimatedCounter end={15} suffix=" Years" />
                    </div>
                    <div className="font-body text-sm md:text-base text-white">Experience</div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 animate-bounce-in" style={{ animationDelay: '800ms' }}>
                  <Button 
                    className="bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium px-8 py-4 text-lg font-semibold ripple transform transition-all duration-200 hover:scale-105 hover:shadow-xl"
                    onClick={() => {
                      const element = document.getElementById('contact-form');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Schedule Free Consultation
                  </Button>
                  <Button 
                    variant="outline" 
                    className="font-medium border-2 border-igh-gold text-igh-gold bg-igh-gold/10 hover:bg-igh-gold hover:text-igh-navy px-8 py-4 text-lg font-semibold transition-all duration-200 hover:scale-105"
                    onClick={() => {
                      const element = document.getElementById('services');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative animate-scale-in" style={{ animationDelay: '400ms' }}>
                <div className="absolute -inset-4 bg-gradient-to-r from-igh-gold to-igh-navy rounded-2xl blur-xl opacity-30"></div>
                <img 
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Professional tax office environment" 
                  className="relative rounded-2xl shadow-2xl tilt-card"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent"></div>
      </section>

      {/* Trust Indicators with Enhanced Design */}
      <SectionReveal>
        <section className="bg-igh-warm-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center justify-center space-x-4 group">
                <div className="p-4 bg-gradient-to-br from-igh-navy to-igh-deep-blue rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Shield className="text-white w-8 h-8" />
                </div>
                <div>
                  <p className="font-subheading font-bold text-igh-deep-blue text-lg">Federally Authorized</p>
                  <p className="font-body text-igh-navy">Enrolled Agents with MST</p>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-4 group">
                <div className="p-4 bg-gradient-to-br from-igh-gold to-yellow-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <MapPin className="text-igh-navy w-8 h-8" />
                </div>
                <div>
                  <p className="font-subheading font-bold text-igh-deep-blue text-lg">Local Experts</p>
                  <p className="font-body text-igh-navy">Serving Orange County since 2024</p>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-4 group">
                <div className="p-4 bg-gradient-to-br from-igh-navy to-igh-deep-blue rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Trophy className="text-white w-8 h-8" />
                </div>
                <div>
                  <p className="font-subheading font-bold text-igh-deep-blue text-lg">Proven Track Record</p>
                  <p className="font-body text-igh-navy">Millions saved for businesses</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Services Overview with 3D Cards */}
      <SectionReveal>
        <section id="services" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-igh-deep-blue mb-6 tracking-wide">
                OUR SERVICES
              </h2>
              <p className="font-body text-xl text-igh-navy max-w-3xl mx-auto leading-relaxed">
                Comprehensive financial solutions designed to maximize your success and minimize your stress
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Tax Services */}
              <SectionReveal delay={100}>
                <Card className="tilt-card hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-igh-navy/5 to-igh-navy/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardContent className="p-8 text-center relative z-10">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-igh-navy/20 rounded-full blur-xl scale-75"></div>
                      <Calculator className="text-igh-navy w-16 h-16 mx-auto relative floating-element" />
                    </div>
                    <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-4">TAX SERVICES</h3>
                    <p className="font-body text-igh-navy mb-6 leading-relaxed">Federal & state preparation, planning, and resolution services</p>
                    <Link href="/tax">
                      <Button className="bg-igh-navy hover:bg-igh-navy/90 text-white font-medium w-full ripple transition-all duration-200 hover:scale-105">
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </SectionReveal>

              {/* Business Services */}
              <SectionReveal delay={200}>
                <Card className="tilt-card hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-yellow-50 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-igh-gold/5 to-igh-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardContent className="p-8 text-center relative z-10">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-igh-gold/20 rounded-full blur-xl scale-75"></div>
                      <Briefcase className="text-igh-gold w-16 h-16 mx-auto relative floating-element-slow" />
                    </div>
                    <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-4">BUSINESS SERVICES</h3>
                    <p className="font-body text-igh-navy mb-6 leading-relaxed">CFO services, accounting, payroll, and business consulting</p>
                    <Link href="/business">
                      <Button className="bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium w-full ripple transition-all duration-200 hover:scale-105">
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </SectionReveal>

              {/* Financial Services */}
              <SectionReveal delay={300}>
                <Card className="tilt-card hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-igh-navy/5 to-igh-navy/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardContent className="p-8 text-center relative z-10">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-igh-navy/20 rounded-full blur-xl scale-75"></div>
                      <TrendingUp className="text-igh-navy w-16 h-16 mx-auto relative floating-element" />
                    </div>
                    <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-4">FINANCIAL SERVICES</h3>
                    <p className="font-body text-igh-navy mb-6 leading-relaxed">Analysis, debt reduction, and financial statement preparation</p>
                    <Link href="/financial">
                      <Button className="bg-igh-navy hover:bg-igh-navy/90 text-white font-medium w-full ripple transition-all duration-200 hover:scale-105">
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </SectionReveal>

              {/* Representation Services */}
              <SectionReveal delay={400}>
                <Card className="tilt-card hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-yellow-50 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-igh-gold/5 to-igh-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardContent className="p-8 text-center relative z-10">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-igh-gold/20 rounded-full blur-xl scale-75"></div>
                      <Gavel className="text-igh-gold w-16 h-16 mx-auto relative floating-element-slow" />
                    </div>
                    <h3 className="font-subheading text-xl font-bold text-igh-deep-blue mb-4">REPRESENTATION</h3>
                    <p className="font-body text-igh-navy mb-6 leading-relaxed">IRS audit representation and tax issue resolution</p>
                    <Link href="/tax">
                      <Button className="bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium w-full ripple transition-all duration-200 hover:scale-105">
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </SectionReveal>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Tax Services Preview */}
      <section className="bg-igh-warm-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-igh-deep-blue mb-4 tracking-wide">
              MAXIMIZE YOUR REFUNDS & MINIMIZE TAX STRESS
            </h2>
            <p className="font-body text-xl text-igh-navy max-w-3xl mx-auto">
              We handle everything—preparation, planning, resolution—so you can focus on what matters.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Tax Preparation */}
            <Card className="shadow-lg border-l-4 border-igh-navy">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <FileText className="text-igh-navy w-12 h-12 mx-auto mb-4" />
                  <h3 className="font-subheading text-xl font-semibold text-igh-deep-blue mb-4 tracking-wide">TAX PREPARATION</h3>
                </div>
                <p className="font-body text-igh-navy mb-6">
                  Accurate federal & state filings (personal & business) with maximized deductions.
                </p>
                <Button className="w-full bg-igh-navy hover:bg-igh-navy/90 text-white font-medium">
                  Get Started →
                </Button>
              </CardContent>
            </Card>

            {/* Tax Planning */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Calendar className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Tax Planning</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  Year-round strategies for optimizing withholding, credits, investments.
                </p>
                <Button className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white font-medium">
                  Book Planning Session →
                </Button>
              </CardContent>
            </Card>

            {/* Tax Resolution */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Scale className="text-igh-blue w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Tax Resolution</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  IRS back taxes, payment plans, penalty abatement, offers-in-compromise.
                </p>
                <Button className="w-full bg-igh-red hover:bg-igh-red/90 text-white font-medium">
                  Resolve My Tax Issue →
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Client Testimonial */}
          <SectionReveal delay={400}>
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-igh-red/20 rounded-full translate-y-12 -translate-x-12"></div>
              <CardContent className="p-12 relative z-10">
                <div className="mb-6">
                  <Quote className="w-12 h-12 mx-auto mb-4 opacity-80 floating-element" />
                  <div className="flex justify-center mb-4">
                    {[1,2,3,4,5].map((star) => (
                      <div key={star} className="w-6 h-6 text-yellow-300 animate-pulse" style={{ animationDelay: `${star * 200}ms` }}>
                        ⭐
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-2xl mb-6 font-light leading-relaxed">
                  "They saved us over <span className="font-bold text-igh-red">$17 million</span>—top-tier planning and exceptional service."
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-lg">Darlena Tran, EA</p>
                    <p className="text-blue-200">Enrolled Agent</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </SectionReveal>
        </div>
      </section>

      {/* Resources Preview */}
      <section className="bg-igh-blue py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Resources Hub</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Tools, calculators, and educational resources to help you stay informed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Resource cards */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <FileText className="text-igh-blue w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Refund Tracker</h3>
                <p className="text-gray-700 text-sm mb-4">Check your refund status</p>
                <Button variant="link" className="text-igh-blue font-medium p-0">
                  Track Now →
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Calendar className="text-igh-red w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Guidelines</h3>
                <p className="text-gray-700 text-sm mb-4">Due dates & calculators</p>
                <Button variant="link" className="text-igh-red font-medium p-0">
                  View Guidelines →
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Briefcase className="text-igh-blue w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Tools</h3>
                <p className="text-gray-700 text-sm mb-4">Templates & calendars</p>
                <Button variant="link" className="text-igh-blue font-medium p-0">
                  Download Tools →
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <TrendingUp className="text-igh-red w-8 h-8 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Tax Education</h3>
                <p className="text-gray-700 text-sm mb-4">Articles & guides</p>
                <Button variant="link" className="text-igh-red font-medium p-0">
                  Learn More →
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Newsletter Signup */}
          <NewsletterSignup />
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      <ContactForm />
      <Footer />
    </div>
  );
}
