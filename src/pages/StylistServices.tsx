import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, MessageCircle, Video, Phone, Mail } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const StylistServices = () => {
  const [selectedService, setSelectedService] = useState("");

  const services = [
    {
      id: "size-consultation",
      title: "Size Consultation",
      duration: "15 minutes",
      price: "Free",
      description: "Get personalized size recommendations based on your measurements and fit preferences.",
      features: ["Body measurement guidance", "Size recommendations", "Fit preference discussion", "Brand-specific sizing advice"]
    },
    {
      id: "virtual-styling",
      title: "Virtual Styling Session",
      duration: "45 minutes",
      price: "$49",
      description: "One-on-one styling session to curate your perfect wardrobe with our expert stylists.",
      features: ["Style assessment", "Wardrobe audit", "Personalized recommendations", "Seasonal styling tips"]
    },
    {
      id: "wardrobe-building",
      title: "Wardrobe Building",
      duration: "90 minutes",
      price: "$99",
      description: "Comprehensive wardrobe consultation to build a cohesive, versatile wardrobe that works for your lifestyle.",
      features: ["Complete style analysis", "Wardrobe planning", "Shopping strategy", "Mix & match guidance"]
    }
  ];

  const stylists = [
    {
      name: "Emma Thompson",
      specialty: "Sustainable Fashion & Minimalist Style",
      experience: "8 years",
      description: "Emma specializes in creating timeless, sustainable wardrobes that reflect personal style while minimizing environmental impact."
    },
    {
      name: "Sofia Rodriguez",
      specialty: "Professional & Business Casual",
      experience: "6 years", 
      description: "Sofia helps busy professionals create polished, versatile wardrobes that transition seamlessly from office to evening."
    },
    {
      name: "Riley Chen",
      specialty: "Size Inclusive & Body Positive Styling",
      experience: "5 years",
      description: "Riley focuses on helping clients of all sizes find flattering, comfortable pieces that celebrate their unique body shape."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-custom py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
            Personal Styling Services
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Work with our expert stylists to find your perfect fit, discover your personal style, 
            and build a wardrobe you'll love. From size consultations to complete wardrobe makeovers.
          </p>
        </section>


        <Separator className="my-16" />

        {/* Meet Our Stylists */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Meet Our Stylists
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {stylists.map((stylist, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="p-0">
                  <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl">👩‍🎨</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">{stylist.name}</h3>
                  <Badge variant="outline" className="mb-4">{stylist.experience} experience</Badge>
                  <p className="text-primary font-medium mb-3">{stylist.specialty}</p>
                  <p className="text-muted-foreground text-sm">{stylist.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-16" />

        {/* Contact Methods */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            How to Connect
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-medium transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <Video className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">Video Call</h3>
                <p className="text-muted-foreground text-sm">Face-to-face styling sessions via video call</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-medium transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">Phone Call</h3>
                <p className="text-muted-foreground text-sm">Personal consultation over the phone</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-medium transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">Live Chat</h3>
                <p className="text-muted-foreground text-sm">Quick questions and instant styling advice</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-medium transition-shadow cursor-pointer">
              <CardContent className="p-0">
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground text-sm">Detailed styling advice via email</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Booking Form */}
        <section className="mb-16">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-heading">Book Your Styling Session</CardTitle>
              <p className="text-muted-foreground">Fill out the form below and we'll match you with the perfect stylist</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">First Name</label>
                  <Input placeholder="Enter your first name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Last Name</label>
                  <Input placeholder="Enter your last name" />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                <Input type="email" placeholder="Enter your email address" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
                <Input type="tel" placeholder="Enter your phone number" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Service Interested In</label>
                <select className="w-full p-3 border border-input rounded-lg bg-background">
                  <option value="">Select a service</option>
                  <option value="size-consultation">Size Consultation (Free)</option>
                  <option value="virtual-styling">Virtual Styling Session ($49)</option>
                  <option value="wardrobe-building">Wardrobe Building ($99)</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Preferred Contact Method</label>
                <select className="w-full p-3 border border-input rounded-lg bg-background">
                  <option value="">Select preferred method</option>
                  <option value="video">Video Call</option>
                  <option value="phone">Phone Call</option>
                  <option value="chat">Live Chat</option>
                  <option value="email">Email</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Tell us about your style goals</label>
                <Textarea 
                  placeholder="What are you hoping to achieve? Any specific challenges or preferences we should know about?"
                  rows={4}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Preferred Time</label>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input type="date" />
                  <select className="p-3 border border-input rounded-lg bg-background">
                    <option value="">Select time</option>
                    <option value="morning">Morning (9am-12pm)</option>
                    <option value="afternoon">Afternoon (12pm-5pm)</option>
                    <option value="evening">Evening (5pm-8pm)</option>
                  </select>
                </div>
              </div>
              
              <Button className="w-full">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule My Session
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                By booking a session, you agree to our terms of service and privacy policy. 
                Free consultations are limited to 15 minutes.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-heading font-bold text-foreground mb-3">How do I prepare for my styling session?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Come prepared with your measurements, photos of outfits you love, and a clear idea of your lifestyle needs. 
                For virtual sessions, ensure you have good lighting and a stable internet connection.
              </p>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-foreground mb-3">Can I reschedule my appointment?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Yes! You can reschedule up to 24 hours before your appointment. Contact us via email or phone to make changes.
              </p>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-foreground mb-3">Do you offer group styling sessions?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                We offer group sessions for parties, corporate events, or friends styling together. 
                Contact us for custom pricing and availability.
              </p>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-foreground mb-3">What if I'm not satisfied with my session?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Your satisfaction is our priority. If you're not happy with your session, we'll work with you to make it right, 
                including offering a complimentary follow-up consultation.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default StylistServices;