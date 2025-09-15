import { Shield, Eye, Lock, Users, Mail, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-soft py-20">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto">
              <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-script text-primary mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Your privacy and personal information are important to us. This policy explains how we collect, use, and protect your data.
              </p>
              <Badge variant="secondary" className="px-4 py-2">
                Last updated: January 2024
              </Badge>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container-custom max-w-4xl">
            {/* Overview */}
            <Card className="shadow-soft mb-8">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Eye className="w-6 h-6 mr-3 text-primary" />
                  Privacy at a Glance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">What We Collect</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Contact information (name, email, phone)</li>
                      <li>• Shipping and billing addresses</li>
                      <li>• Purchase history and preferences</li>
                      <li>• Website usage and analytics data</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">How We Use It</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Process orders and shipments</li>
                      <li>• Provide customer service</li>
                      <li>• Send updates and marketing (with consent)</li>
                      <li>• Improve our website and services</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Sections */}
            <div className="space-y-8">
              {/* Information Collection */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Information We Collect
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Personal Information</h4>
                    <p className="text-muted-foreground mb-4">
                      When you create an account, make a purchase, or contact us, we may collect:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Full name and contact details (email, phone number)</li>
                      <li>• Billing and shipping addresses</li>
                      <li>• Payment information (processed securely by our payment partners)</li>
                      <li>• Birth date (for birthday offers and age verification)</li>
                      <li>• Communication preferences and marketing consent</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Automatic Information</h4>
                    <p className="text-muted-foreground mb-4">
                      When you visit our website, we automatically collect:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• IP address and browser information</li>
                      <li>• Pages visited and time spent on site</li>
                      <li>• Referring website and search terms</li>
                      <li>• Device type and operating system</li>
                      <li>• Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* How We Use Information */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-primary" />
                    How We Use Your Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Order Processing & Service</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Process and fulfill your orders</li>
                      <li>• Communicate about your purchases and account</li>
                      <li>• Provide customer support and handle returns</li>
                      <li>• Prevent fraud and ensure payment security</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Marketing & Communication</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Send promotional emails and newsletters (with your consent)</li>
                      <li>• Notify you about new products, sales, and special offers</li>
                      <li>• Provide personalized styling recommendations</li>
                      <li>• Send birthday and anniversary offers</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Website Improvement</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Analyze website usage and customer behavior</li>
                      <li>• Improve our website design and functionality</li>
                      <li>• Personalize your shopping experience</li>
                      <li>• Conduct market research and surveys</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Data Protection */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-primary" />
                    How We Protect Your Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Security Measures</h4>
                    <p className="text-muted-foreground mb-4">
                      We implement industry-standard security measures to protect your personal information:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• SSL encryption for all data transmission</li>
                      <li>• Secure servers with restricted access</li>
                      <li>• Regular security audits and updates</li>
                      <li>• PCI DSS compliance for payment processing</li>
                      <li>• Employee training on data protection</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Data Retention</h4>
                    <p className="text-muted-foreground mb-4">
                      We retain your personal information only as long as necessary:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Account information: Until you request deletion or remain inactive for 3 years</li>
                      <li>• Order history: 7 years for accounting and legal requirements</li>
                      <li>• Marketing data: Until you unsubscribe or opt out</li>
                      <li>• Website analytics: Anonymized after 26 months</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Sharing Information */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-primary" />
                    Information Sharing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Service Providers</h4>
                    <p className="text-muted-foreground mb-4">
                      We share information with trusted partners who help us operate our business:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Payment processors (for secure transaction processing)</li>
                      <li>• Shipping carriers (for order delivery)</li>
                      <li>• Email service providers (for newsletters and notifications)</li>
                      <li>• Analytics services (for website improvement)</li>
                      <li>• Customer service platforms (for support)</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">We Never Sell Your Data</h4>
                    <p className="text-muted-foreground">
                      We do not sell, rent, or trade your personal information to third parties for their marketing purposes. 
                      Your information is only shared as described in this policy or with your explicit consent.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Your Rights */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-primary" />
                    Your Privacy Rights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Control Your Information</h4>
                    <p className="text-muted-foreground mb-4">You have the right to:</p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Access and review your personal information</li>
                      <li>• Correct or update inaccurate information</li>
                      <li>• Delete your account and personal data</li>
                      <li>• Opt out of marketing communications</li>
                      <li>• Request a copy of your data</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Managing Communications</h4>
                    <p className="text-muted-foreground mb-4">
                      You can control how we communicate with you:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Unsubscribe from emails using the link in any newsletter</li>
                      <li>• Update preferences in your account settings</li>
                      <li>• Contact us to adjust communication frequency</li>
                      <li>• Opt out of SMS messages by replying STOP</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Contact */}
              <Card className="shadow-soft bg-gradient-soft">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-script text-primary mb-4">
                      Questions About Privacy?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      If you have questions about this privacy policy or how we handle your information, 
                      we're here to help.
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>Email: privacy@stitchandstone.ca</p>
                      <p>Phone: 1-800-STITCH (784-8244)</p>
                      <p>
                        Mail: Privacy Officer, Stitch & Stone<br />
                        123 Main Street, Toronto, ON M1A 1A1
                      </p>
                    </div>
                  </div>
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

export default Privacy;