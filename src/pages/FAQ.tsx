import { useState } from "react";
import { Search, Plus, Minus, MessageCircle, Phone, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const faqCategories = [
    {
      title: "Orders & Shipping",
      icon: "📦",
      faqs: [
        {
          question: "How long does shipping take?",
          answer: "We offer three shipping options: Standard (5-7 business days), Express (2-3 business days), and Next Day delivery. All orders placed before 2PM EST ship the same day."
        },
        {
          question: "Do you offer free shipping?",
          answer: "Yes! We offer free standard shipping on all orders over $75 within Canada. For orders under $75, standard shipping is $8.95."
        },
        {
          question: "Can I track my order?",
          answer: "Absolutely! Once your order ships, you'll receive a tracking number via email. You can also track your order by logging into your account on our website."
        },
        {
          question: "What if I need to change my shipping address?",
          answer: "If your order hasn't shipped yet, contact us immediately at hello@stitchandstone.ca or 1-800-STITCH. Once shipped, we cannot redirect packages."
        }
      ]
    },
    {
      title: "Returns & Exchanges",
      icon: "🔄",
      faqs: [
        {
          question: "What is your return policy?",
          answer: "We offer a 30-day return policy from the date of delivery. Items must be unworn, unwashed, and have all original tags attached. Returns are free with our prepaid labels."
        },
        {
          question: "How do I start a return?",
          answer: "Visit our returns page, enter your order information, and print your prepaid return label. Package your items and drop them off at any courier location."
        },
        {
          question: "Can I exchange for a different size?",
          answer: "Yes! We offer free size exchanges within 30 days, subject to availability. The process is expedited to get you the right size quickly."
        },
        {
          question: "What items cannot be returned?",
          answer: "Final sale items (marked over 50% off), intimates, swimwear, and custom or personalized items cannot be returned for hygiene and quality reasons."
        }
      ]
    },
    {
      title: "Sizing & Fit",
      icon: "📏",
      faqs: [
        {
          question: "How do I find my size?",
          answer: "Check our detailed size guide which includes measurements for each garment. If you're between sizes, we recommend sizing up for a more comfortable fit."
        },
        {
          question: "Do your clothes run true to size?",
          answer: "Our sizing is consistent, but each brand may fit slightly differently. We provide detailed measurements and fit notes for each item to help you choose."
        },
        {
          question: "What if the size doesn't fit?",
          answer: "No worries! We offer free size exchanges within 30 days. You can also reach out to our styling team for personalized fit advice."
        },
        {
          question: "Do you offer petite or plus sizes?",
          answer: "We carry sizes XS-3XL and work with brands that offer inclusive sizing. Our collection includes petite-friendly options, and we're always expanding our size range."
        }
      ]
    },
    {
      title: "Account & Ordering",
      icon: "👤",
      faqs: [
        {
          question: "Do I need an account to place an order?",
          answer: "You can checkout as a guest, but creating an account lets you track orders, save favorites, and access exclusive member perks."
        },
        {
          question: "How do I reset my password?",
          answer: "Click 'Forgot Password' on the login page and enter your email. We'll send you a secure link to reset your password."
        },
        {
          question: "Can I modify or cancel my order?",
          answer: "Contact us immediately at 1-800-STITCH if you need to modify or cancel. We process orders quickly, so we can only make changes if your order hasn't shipped."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and Shopify Pay for your convenience."
        }
      ]
    },
    {
      title: "Products & Care",
      icon: "👗",
      faqs: [
        {
          question: "How do I care for my garments?",
          answer: "Each item comes with detailed care instructions. Generally, we recommend gentle washing in cold water and air drying to maintain quality and extend garment life."
        },
        {
          question: "Are your clothes ethically made?",
          answer: "Yes! We partner with brands that prioritize ethical manufacturing, fair labor practices, and sustainable materials. Look for our 'Sustainably Made' badges."
        },
        {
          question: "Do you restock sold-out items?",
          answer: "Some items are restocked regularly, while others are limited edition. Sign up for restock notifications on product pages to be notified when items are available again."
        },
        {
          question: "Can I get styling advice?",
          answer: "Absolutely! Our styling team offers free advice via chat, email, or phone. We also offer personal styling appointments both in-store and virtually."
        }
      ]
    }
  ];

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-soft py-20">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-script text-primary mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Find answers to common questions about shopping, shipping, returns, and more.
              </p>
              
              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16">
          <div className="container-custom">
            {searchTerm === "" ? (
              // Show all categories when no search
              <div className="space-y-12">
                {faqCategories.map((category, categoryIndex) => (
                  <div key={categoryIndex}>
                    <div className="text-center mb-8">
                      <div className="text-4xl mb-4">{category.icon}</div>
                      <h2 className="text-2xl font-script text-primary mb-2">{category.title}</h2>
                    </div>
                    
                    <Card className="shadow-soft">
                      <CardContent className="p-6">
                        <Accordion type="single" collapsible className="w-full">
                          {category.faqs.map((faq, faqIndex) => (
                            <AccordionItem 
                              key={faqIndex} 
                              value={`${categoryIndex}-${faqIndex}`}
                              className="border-b border-border/50 last:border-b-0"
                            >
                              <AccordionTrigger className="text-left hover:text-primary transition-colors py-4">
                                {faq.question}
                              </AccordionTrigger>
                              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                                {faq.answer}
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            ) : (
              // Show filtered results when searching
              <div>
                {filteredFAQs.length > 0 ? (
                  <div className="space-y-8">
                    <div className="text-center">
                      <Badge variant="secondary" className="mb-4">
                        {filteredFAQs.reduce((acc, category) => acc + category.faqs.length, 0)} results found
                      </Badge>
                    </div>
                    
                    {filteredFAQs.map((category, categoryIndex) => (
                      <Card key={categoryIndex} className="shadow-soft">
                        <CardContent className="p-6">
                          <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
                            <span className="mr-2">{category.icon}</span>
                            {category.title}
                          </h3>
                          <Accordion type="single" collapsible className="w-full">
                            {category.faqs.map((faq, faqIndex) => (
                              <AccordionItem 
                                key={faqIndex} 
                                value={`${categoryIndex}-${faqIndex}`}
                                className="border-b border-border/50 last:border-b-0"
                              >
                                <AccordionTrigger className="text-left hover:text-primary transition-colors py-4">
                                  {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                                  {faq.answer}
                                </AccordionContent>
                              </AccordionItem>
                            ))}
                          </Accordion>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">No results found</h3>
                    <p className="text-muted-foreground mb-6">
                      We couldn't find any FAQs matching "{searchTerm}". Try a different search term.
                    </p>
                    <Button variant="outline-warm" onClick={() => setSearchTerm("")}>
                      Clear Search
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gradient-soft">
          <div className="container-custom">
            <Card className="shadow-medium max-w-4xl mx-auto">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-script text-primary mb-4">
                    Still Have Questions?
                  </h2>
                  <p className="text-muted-foreground">
                    Our friendly customer service team is here to help with anything you need.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Live Chat</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get instant help during business hours
                    </p>
                    <Button variant="outline-warm" size="sm">
                      Start Chat
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      1-800-STITCH (784-8244)
                    </p>
                    <Button variant="outline-warm" size="sm">
                      Call Now
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      hello@stitchandstone.ca
                    </p>
                    <Button variant="outline-warm" size="sm">
                      Send Email
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;