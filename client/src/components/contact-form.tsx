import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SectionReveal } from "@/components/ui/section-reveal";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, User, Upload, Calendar } from "lucide-react";

const consultationSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  serviceInterest: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type ConsultationForm = z.infer<typeof consultationSchema>;

export function ContactForm() {
  const { toast } = useToast();
  
  const form = useForm<ConsultationForm>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      serviceInterest: "",
      message: "",
    },
  });

  const consultationMutation = useMutation({
    mutationFn: (data: ConsultationForm) => 
      apiRequest("POST", "/api/consultations", data),
    onSuccess: () => {
      toast({
        title: "Consultation Requested",
        description: "Thank you for your inquiry! We will contact you soon.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit consultation request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ConsultationForm) => {
    consultationMutation.mutate(data);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="contact-form">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl shadow-lg floating-element">
                <Send className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Get Started Today
            </h2>
            <p className="text-xl text-gray-800 max-w-2xl mx-auto leading-relaxed">
              Schedule your free consultation and discover how we can help maximize your financial success
            </p>
          </div>
        </SectionReveal>

        {/* Client Portal Buttons */}
        <SectionReveal delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Client Portal Login */}
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-igh-navy rounded-full">
                    <User className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-igh-navy mb-4">Client Portal Login</h3>
                <p className="text-gray-600 mb-6">
                  Access your secure client portal to view documents and communicate with our team
                </p>
                <Button 
                  className="w-full bg-igh-navy hover:bg-igh-navy/90 text-white font-medium"
                  onClick={() => window.open('https://www.ighservices.taxdome.com', '_blank')}
                >
                  <User className="w-4 h-4 mr-2" />
                  Access Portal
                </Button>
              </CardContent>
            </Card>

            {/* Secured File Upload */}
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-igh-gold rounded-full">
                    <Upload className="w-8 h-8 text-igh-navy" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-igh-navy mb-4">Secured File Upload</h3>
                <p className="text-gray-600 mb-6">
                  Safely upload your tax documents through our encrypted file transfer system
                </p>
                <Button 
                  className="w-full bg-igh-gold hover:bg-igh-gold/90 text-igh-navy font-medium"
                  onClick={() => window.open('https://www.encyro.com/ighservices', '_blank')}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Files
                </Button>
              </CardContent>
            </Card>

            {/* Schedule Appointment */}
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-igh-navy rounded-full">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-igh-navy mb-4">Schedule Appointment</h3>
                <p className="text-gray-600 mb-6">
                  Book a consultation with our tax professionals at your convenience
                </p>
                <Button 
                  className="w-full bg-igh-navy hover:bg-igh-navy/90 text-white font-medium"
                  onClick={() => window.open('https://calendly.com/ighservices/connection', '_blank')}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </SectionReveal>

        {/* Contact Information & Business Hours - Horizontal Layout */}
        <SectionReveal delay={400}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-navy mb-6 flex items-center">
                  <MapPin className="w-6 h-6 mr-3 text-igh-gold" />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-igh-gold w-5 h-5 mt-1" />
                    <div>
                      <p className="font-semibold text-igh-navy">Address</p>
                      <p className="text-gray-700">11501 Brookhurst St, Ste 204<br />Garden Grove, CA 92840</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Phone className="text-igh-gold w-5 h-5" />
                    <div>
                      <p className="font-semibold text-igh-navy">Phone</p>
                      <p className="text-gray-700">(714) 266-6603</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="text-igh-gold w-5 h-5" />
                    <div>
                      <p className="font-semibold text-igh-navy">Email</p>
                      <p className="text-gray-700">ingoodhandsservices714@gmail.com</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-igh-navy mb-6 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-igh-gold" />
                  Business Hours
                </h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium">Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium">Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Sunday</span>
                    <span className="text-igh-gold font-medium">By Appointment</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
