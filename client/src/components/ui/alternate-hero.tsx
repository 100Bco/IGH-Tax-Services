import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Star, Users, Trophy, Calculator } from "lucide-react";

export function AlternateHero() {
  return (
    <section className="relative bg-white py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-red-50"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-20 left-10 w-2 h-2 bg-igh-blue rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-igh-red rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-igh-blue rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Trust Indicators Bar */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-16 animate-fade-in">
          <div className="flex items-center space-x-2 text-gray-900">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="font-medium">5-Star Rated</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-900">
            <Users className="w-5 h-5 text-igh-blue" />
            <span className="font-medium">500+ Happy Clients</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-900">
            <Trophy className="w-5 h-5 text-igh-red" />
            <span className="font-medium">EA Certified</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="order-2 lg:order-1">
            <div className="animate-slide-up">
              <div className="inline-flex items-center space-x-2 bg-igh-blue/10 px-4 py-2 rounded-full mb-6">
                <CheckCircle2 className="w-5 h-5 text-igh-blue" />
                <span className="text-igh-blue font-medium">Trusted by Orange County</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Stop Overpaying 
                <span className="text-igh-red"> Taxes</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
                Expert tax preparation and financial planning that <strong>saves you money</strong> and eliminates stress.
              </p>

              {/* Key Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {[
                  "Maximize your refund",
                  "Year-round tax planning",
                  "IRS problem resolution",
                  "Business growth strategies"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3 animate-slide-up" style={{ animationDelay: `${(index + 2) * 200}ms` }}>
                    <CheckCircle2 className="w-5 h-5 text-igh-blue flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-bounce-in" style={{ animationDelay: '1200ms' }}>
                <Button 
                  size="lg"
                  className="bg-igh-red hover:bg-igh-red/90 text-white px-8 py-4 text-lg font-semibold ripple transform transition-all duration-200 hover:scale-105 hover:shadow-xl"
                  onClick={() => {
                    const element = document.getElementById('contact-form');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Get Free Tax Review
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-igh-blue text-igh-blue hover:bg-igh-blue hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-200 hover:scale-105"
                  onClick={() => {
                    const element = document.getElementById('services');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  See Our Services
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Statistics Cards */}
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-6 animate-scale-in" style={{ animationDelay: '600ms' }}>
              {/* Savings Card */}
              <Card className="tilt-card bg-gradient-to-br from-igh-red to-red-600 text-white border-0 shadow-xl">
                <CardContent className="p-6 text-center">
                  <Calculator className="w-8 h-8 mx-auto mb-3 opacity-90" />
                  <div className="text-3xl font-bold mb-2">
                    <AnimatedCounter end={17} prefix="$" suffix="M+" />
                  </div>
                  <div className="text-sm opacity-90">Client Savings</div>
                </CardContent>
              </Card>

              {/* Experience Card */}
              <Card className="tilt-card bg-gradient-to-br from-igh-blue to-blue-600 text-white border-0 shadow-xl">
                <CardContent className="p-6 text-center">
                  <Trophy className="w-8 h-8 mx-auto mb-3 opacity-90" />
                  <div className="text-3xl font-bold mb-2">
                    <AnimatedCounter end={15} suffix="+" />
                  </div>
                  <div className="text-sm opacity-90">Years Experience</div>
                </CardContent>
              </Card>

              {/* Clients Card */}
              <Card className="tilt-card bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-xl">
                <CardContent className="p-6 text-center">
                  <Users className="w-8 h-8 mx-auto mb-3 opacity-90" />
                  <div className="text-3xl font-bold mb-2">
                    <AnimatedCounter end={500} suffix="+" />
                  </div>
                  <div className="text-sm opacity-90">Happy Clients</div>
                </CardContent>
              </Card>

              {/* Rating Card */}
              <Card className="tilt-card bg-gradient-to-br from-yellow-500 to-orange-500 text-white border-0 shadow-xl">
                <CardContent className="p-6 text-center">
                  <Star className="w-8 h-8 mx-auto mb-3 opacity-90" />
                  <div className="text-3xl font-bold mb-2">5.0</div>
                  <div className="text-sm opacity-90">Star Rating</div>
                </CardContent>
              </Card>
            </div>

            {/* Trust Statement */}
            <div className="mt-8 text-center animate-fade-in" style={{ animationDelay: '1000ms' }}>
              <p className="text-gray-600 font-medium">
                "Federally Authorized Enrolled Agents"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}