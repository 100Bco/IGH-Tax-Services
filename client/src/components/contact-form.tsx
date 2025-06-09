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
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Enhanced Contact Form */}
            <SectionReveal delay={200}>
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-igh-blue/5 rounded-full -translate-y-16 translate-x-16"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <CheckCircle className="w-6 h-6 text-igh-blue mr-2" />
                    Request Free Consultation
                  </CardTitle>
                  <p className="text-gray-700">Get expert advice tailored to your specific needs</p>
                </CardHeader>
                <CardContent className="relative z-10">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="First Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Last Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="Email Address" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="Phone Number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="serviceInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Interest</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Service Interest" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="tax-preparation">Tax Preparation</SelectItem>
                            <SelectItem value="business-services">Business Services</SelectItem>
                            <SelectItem value="financial-planning">Financial Planning</SelectItem>
                            <SelectItem value="irs-representation">IRS Representation</SelectItem>
                            <SelectItem value="tax-planning">Tax Planning</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your needs..." 
                            rows={4} 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                      <Button 
                        type="submit" 
                        className="w-full bg-igh-blue hover:bg-igh-blue/90 text-white font-semibold text-lg py-3 ripple transition-all duration-200 hover:scale-105"
                        disabled={consultationMutation.isPending}
                      >
                        {consultationMutation.isPending ? "Submitting..." : "Schedule Free Consultation"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </SectionReveal>

            {/* Enhanced Contact Information */}
            <SectionReveal delay={400}>
              <div className="space-y-8">
                {/* Contact-themed Image */}
                <div className="mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
                    alt="Professional consultation and contact" 
                    className="w-full h-48 object-cover rounded-lg shadow-lg"
                  />
                </div>
                
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-igh-red w-6 h-6 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-700">11501 Brookhurst St, Ste 204<br />Garden Grove, CA 92840</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="text-igh-blue w-6 h-6" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-700">(714) 266-6603</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="text-igh-red w-6 h-6" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-700">ingoodhandsservices714@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Business Hours
                </h4>
                <div className="space-y-2 text-gray-700">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>By Appointment</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map placeholder */}
            <div className="bg-gray-200 rounded-xl h-48 flex items-center justify-center">
              <p className="text-gray-500">Interactive Map</p>
            </div>
          </div>
        </SectionReveal>
        </div>
      </div>
    </section>
  );
}
