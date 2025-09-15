import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-soft py-20">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-script text-primary mb-6">
                We'd Love to Hear From You
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Have a question about your order, need styling advice, or just want to say hello? 
                Our friendly team is here to help with whatever you need.
              </p>
              <Badge variant="secondary" className="mb-8">
                <Clock className="w-4 h-4 mr-2" />
                Response time: Within 24 hours
              </Badge>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="text-center shadow-soft hover:shadow-medium transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Call Us</CardTitle>
                  <CardDescription>
                    Speak directly with our customer service team
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-primary mb-2">1-800-STITCH (784-8244)</p>
                  <p className="text-sm text-muted-foreground">
                    Monday - Friday: 9AM - 6PM EST<br />
                    Saturday: 10AM - 4PM EST
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-soft hover:shadow-medium transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Email Us</CardTitle>
                  <CardDescription>
                    Send us a message and we'll respond quickly
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-primary mb-2">hello@stitchandstone.ca</p>
                  <p className="text-sm text-muted-foreground">
                    We typically respond within 2-4 hours<br />
                    during business hours
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-soft hover:shadow-medium transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Live Chat</CardTitle>
                  <CardDescription>
                    Get instant help with our live chat feature
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline-warm" className="mb-2">
                    Start Chat
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    Available during business hours<br />
                    for immediate assistance
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form and Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="text-2xl font-script text-primary">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What can we help you with?"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your question or concern..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Store Info */}
              <div className="space-y-8">
                <Card className="shadow-soft">
                  <CardHeader>
                    <div className="flex items-center space-x-2 mb-4">
                      <MapPin className="w-6 h-6 text-primary" />
                      <CardTitle className="text-xl">Visit Our Boutique</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-semibold text-foreground">Stitch & Stone Boutique</p>
                      <p className="text-muted-foreground">
                        123 Main Street<br />
                        Toronto, ON M1A 1A1<br />
                        Canada
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-foreground mb-2">Store Hours:</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>Monday - Friday: 10AM - 8PM</p>
                        <p>Saturday: 10AM - 6PM</p>
                        <p>Sunday: 12PM - 5PM</p>
                      </div>
                    </div>

                  </CardContent>
                </Card>

                <Card className="shadow-soft bg-gradient-soft">
                  <CardContent className="p-6">
                    <h3 className="font-script text-xl text-primary mb-4">
                      Personal Styling Services
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Book a one-on-one styling session with our expert stylists. 
                      Available both in-store and virtually.
                    </p>
                    <Button variant="hero" size="sm" asChild>
                      <Link to="/book-appointment">Book Appointment</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;