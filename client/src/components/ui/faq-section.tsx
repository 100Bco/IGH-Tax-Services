import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionReveal } from "@/components/ui/section-reveal";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: 'tax' | 'business' | 'general';
}

const faqData: FAQItem[] = [
  {
    question: "What makes IGH Tax Services different from other tax preparers?",
    answer: "We are federally authorized Enrolled Agents with Master of Science in Taxation qualifications, giving us unlimited representation rights before the IRS. Our team has saved clients over $17 million through strategic tax planning and resolution services.",
    category: 'general'
  },
  {
    question: "Do you offer year-round tax planning services?",
    answer: "Yes, we provide comprehensive year-round tax planning including quarterly check-ins, withholding optimization, investment strategies, and proactive tax management to minimize your liability throughout the year.",
    category: 'tax'
  },
  {
    question: "Can you help with IRS audits and tax problems?",
    answer: "Absolutely. As Enrolled Agents, we provide full representation during IRS and state audits, handle back tax issues, negotiate payment plans, and work on penalty abatement and offers-in-compromise.",
    category: 'tax'
  },
  {
    question: "What business services do you provide?",
    answer: "We offer comprehensive CFO services including bookkeeping, payroll management, business consulting, entity formation assistance, and strategic financial planning to help your business grow.",
    category: 'business'
  },
  {
    question: "How much do your services cost?",
    answer: "Our fees vary based on the complexity of your situation and services needed. We offer free consultations to discuss your needs and provide transparent pricing. Contact us to learn more about our competitive rates.",
    category: 'general'
  },
  {
    question: "Do you work with both individuals and businesses?",
    answer: "Yes, we serve both individual taxpayers and businesses of all sizes, from sole proprietorships to corporations. Our services are tailored to meet the specific needs of each client.",
    category: 'general'
  }
];

export function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<'all' | 'tax' | 'business' | 'general'>('all');

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const filteredFAQs = activeCategory === 'all' 
    ? faqData 
    : faqData.filter(faq => faq.category === activeCategory);

  const categories = [
    { key: 'all', label: 'All Questions' },
    { key: 'tax', label: 'Tax Services' },
    { key: 'business', label: 'Business' },
    { key: 'general', label: 'General' }
  ] as const;

  return (
    <SectionReveal>
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-br from-igh-blue to-blue-600 rounded-2xl shadow-lg">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-igh-gray mb-6 bg-gradient-to-r from-igh-gray to-igh-blue bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get answers to common questions about our tax and financial services
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category.key
                    ? 'bg-igh-blue text-white shadow-lg'
                    : 'bg-white text-igh-gray hover:bg-gray-50 border border-gray-200'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <SectionReveal key={index} delay={index * 100}>
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleItem(index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                    >
                      <h3 className="text-lg font-semibold text-igh-gray pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        {openItems.includes(index) ? (
                          <ChevronUp className="w-5 h-5 text-igh-blue" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-igh-blue" />
                        )}
                      </div>
                    </button>
                    
                    <div className={`transition-all duration-300 ease-in-out ${
                      openItems.includes(index) 
                        ? 'max-h-96 opacity-100' 
                        : 'max-h-0 opacity-0'
                    } overflow-hidden`}>
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100">
                        <div className="pt-4">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SectionReveal>
            ))}
          </div>

          {/* Contact CTA */}
          <SectionReveal delay={600}>
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-6">
                Still have questions? We're here to help.
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('contact-form');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-igh-blue hover:bg-igh-blue/90 text-white px-8 py-4 rounded-full font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg ripple"
              >
                Contact Us Today
              </button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </SectionReveal>
  );
}