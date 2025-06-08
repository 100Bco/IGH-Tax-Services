import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type NewsletterForm = z.infer<typeof newsletterSchema>;

export function NewsletterSignup() {
  const { toast } = useToast();
  
  const form = useForm<NewsletterForm>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const newsletterMutation = useMutation({
    mutationFn: (data: NewsletterForm) => 
      apiRequest("POST", "/api/newsletter", data),
    onSuccess: () => {
      toast({
        title: "Successfully Subscribed",
        description: "Thank you for subscribing to our newsletter!",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: NewsletterForm) => {
    newsletterMutation.mutate(data);
  };

  return (
    <div className="bg-blue-800 rounded-xl p-8 text-center">
      <h3 className="text-2xl font-semibold text-white mb-4">Stay Updated</h3>
      <p className="text-blue-100 mb-6">Get tax tips and updates delivered to your inbox</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto">
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="bg-white border-0 focus:ring-2 focus:ring-white"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage className="text-red-200" />
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              className="bg-igh-red hover:bg-igh-red/90 text-white font-medium"
              disabled={newsletterMutation.isPending}
            >
              {newsletterMutation.isPending ? "..." : "Subscribe"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
