import { useState } from "react";
import { Calendar, Clock, User, Phone, Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    notes: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Appointment request sent!",
      description: "We'll contact you within 24 hours to confirm your appointment.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      serviceType: "",
      preferredDate: "",
      preferredTime: "",
      notes: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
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
                Book Your Personal Styling Session
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Work one-on-one with our expert stylists to discover your perfect look. 
                Available both in-store and virtually for your convenience.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Badge variant="secondary" className="text-sm">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Expert Stylists
                </Badge>
                <Badge variant="secondary" className="text-sm">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Personalized Service
                </Badge>
                <Badge variant="secondary" className="text-sm">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  In-Store & Virtual Options
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Booking */}
        <section className="py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Services Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-script text-primary mb-6">Our Styling Services</h2>
                  <p className="text-muted-foreground mb-8">
                    Choose from our range of personalized styling services designed to help you look and feel your best.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="shadow-soft">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl flex items-center space-x-2">
                        <User className="w-5 h-5 text-primary" />
                        <span>Personal Shopping (90 min)</span>
                      </CardTitle>
                      <CardDescription>
                        Complete wardrobe consultation with curated selections
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Perfect for special events or wardrobe refreshes. Includes style assessment, 
                        personal shopping, and outfit coordination.
                      </p>
                      <p className="font-semibold text-primary">Starting at $150</p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-soft">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl flex items-center space-x-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span>Wardrobe Audit (60 min)</span>
                      </CardTitle>
                      <CardDescription>
                        Organize and optimize your existing wardrobe
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        We'll help you organize, mix & match, and identify gaps in your current wardrobe.
                      </p>
                      <p className="font-semibold text-primary">Starting at $100</p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-soft">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl flex items-center space-x-2">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Virtual Styling (45 min)</span>
                      </CardTitle>
                      <CardDescription>
                        Online styling consultation via video call
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Convenient styling session from the comfort of your home with personalized recommendations.
                      </p>
                      <p className="font-semibold text-primary">Starting at $75</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Booking Form */}
              <Card className="shadow-soft h-fit">
                <CardHeader>
                  <CardTitle className="text-2xl font-script text-primary">Book Your Session</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll contact you to confirm your appointment details.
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
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                          Phone Number *
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(555) 123-4567"
                          required
                        />
                      </div>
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

                    <div>
                      <label htmlFor="serviceType" className="block text-sm font-medium text-foreground mb-2">
                        Service Type *
                      </label>
                      <Select onValueChange={(value) => handleSelectChange("serviceType", value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal-shopping">Personal Shopping (90 min)</SelectItem>
                          <SelectItem value="wardrobe-audit">Wardrobe Audit (60 min)</SelectItem>
                          <SelectItem value="virtual-styling">Virtual Styling (45 min)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="preferredDate" className="block text-sm font-medium text-foreground mb-2">
                          Preferred Date
                        </label>
                        <Input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="preferredTime" className="block text-sm font-medium text-foreground mb-2">
                          Preferred Time
                        </label>
                        <Select onValueChange={(value) => handleSelectChange("preferredTime", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="morning">Morning (9AM - 12PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                            <SelectItem value="evening">Evening (5PM - 8PM)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-2">
                        Special Requests or Notes
                      </label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Tell us about your style goals, any specific events, or special requests..."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Calendar className="w-4 h-4 mr-2" />
                      Request Appointment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BookAppointment;