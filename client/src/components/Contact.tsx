import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import FadeInSection from "./FadeInSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Mail, Phone, MapPin, Linkedin, Twitter, Globe } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error sending message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 text-center text-foreground" data-testid="contact-title">
            Let's Transform Your Email Marketing
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground" data-testid="contact-info-title">
                Get in Touch
              </h3>
              <p className="text-muted-foreground mb-8">
                Ready to turn your leads into loyal customers? Let's discuss how I can help optimize your email marketing strategy and boost your conversions.
              </p>
              <div className="space-y-4" data-testid="contact-details">
                <div className="flex items-center text-muted-foreground">
                  <Mail className="text-primary mr-4 w-5 h-5" />
                  <span className="text-[#6b7280] bg-[transparent]">support@riyaghoshal.com</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Phone className="text-primary mr-4 w-5 h-5" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="text-primary mr-4 w-5 h-5" />
                  <span>New York, NY</span>
                </div>
              </div>
              <div className="flex space-x-4 mt-8" data-testid="social-links">
                <button className="text-primary hover:text-primary/80 text-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                  <Linkedin className="w-6 h-6" />
                </button>
                <button className="text-primary hover:text-primary/80 text-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                  <Twitter className="w-6 h-6" />
                </button>
                <button className="text-primary hover:text-primary/80 text-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                  <Globe className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div>
              {isSubmitted ? (
                <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="contact-success">
                  <div className="text-primary text-4xl mb-4">✓</div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. I'll get back to you within 24 hours to discuss how we can transform your email marketing.
                  </p>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-medium">Name</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="Your Name"
                              className="bg-input border-border text-foreground"
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-medium">Email</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              type="email"
                              placeholder="your.email@example.com"
                              className="bg-input border-border text-foreground"
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-medium">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              rows={4}
                              placeholder="Tell me about your business and email marketing challenges..."
                              className="bg-input border-border text-foreground resize-none"
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="btn-primary w-full py-4 text-lg font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg"
                      disabled={mutation.isPending}
                      data-testid="submit-contact"
                    >
                      {mutation.isPending ? "Sending..." : "Let's Talk"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Contact;
