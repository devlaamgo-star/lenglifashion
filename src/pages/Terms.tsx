import { Scale, ShoppingCart, CreditCard, Shield, AlertTriangle, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-soft py-20">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto">
              <Scale className="w-16 h-16 text-primary mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-script text-primary mb-6">
                Terms of Service
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                These terms govern your use of our website and services. By shopping with us, you agree to these terms.
              </p>
              <Badge variant="secondary" className="px-4 py-2">
                Effective: January 2024
              </Badge>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container-custom max-w-4xl">
            {/* Quick Overview */}
            <Card className="shadow-soft mb-8 bg-gradient-soft">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-script text-primary mb-4">Terms Overview</h2>
                  <p className="text-muted-foreground">
                    Here are the key points of our terms of service
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <ShoppingCart className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">Fair Shopping</h4>
                    <p className="text-sm text-muted-foreground">
                      Shop responsibly, respect our policies, and enjoy your experience
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">Your Protection</h4>
                    <p className="text-sm text-muted-foreground">
                      We protect your rights while ensuring fair use of our services
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <CreditCard className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">Secure Payments</h4>
                    <p className="text-sm text-muted-foreground">
                      All transactions are secure and processed safely
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Terms */}
            <div className="space-y-8">
              {/* Acceptance of Terms */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Acceptance of Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    By accessing and using the Stitch & Stone website (stitchandstone.ca), creating an account, 
                    or making a purchase, you agree to be bound by these Terms of Service and all applicable laws and regulations.
                  </p>
                  <p className="text-muted-foreground">
                    If you do not agree with any of these terms, you are prohibited from using or accessing this site. 
                    We reserve the right to update these terms at any time, and your continued use of the site constitutes acceptance of any changes.
                  </p>
                </CardContent>
              </Card>

              {/* Use of Website */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-primary" />
                    Website Use Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Permitted Use</h4>
                    <p className="text-muted-foreground mb-4">You may use our website to:</p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Browse and purchase products for personal use</li>
                      <li>• Create and manage your account</li>
                      <li>• Access customer service and support</li>
                      <li>• Sign up for newsletters and marketing communications</li>
                      <li>• Leave reviews and feedback on products</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Prohibited Activities</h4>
                    <p className="text-muted-foreground mb-4">You agree not to:</p>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Use the site for any unlawful purpose or in violation of these terms</li>
                      <li>• Attempt to gain unauthorized access to our systems</li>
                      <li>• Interfere with or disrupt the website's functionality</li>
                      <li>• Copy, reproduce, or distribute content without permission</li>
                      <li>• Use automated systems to access the site (bots, scrapers, etc.)</li>
                      <li>• Submit false, misleading, or fraudulent information</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Orders and Payments */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-primary" />
                    Orders and Payments
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Order Process</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• All orders are subject to availability and confirmation</li>
                      <li>• We reserve the right to refuse or cancel orders at our discretion</li>
                      <li>• Order confirmation does not guarantee product availability</li>
                      <li>• Prices and availability are subject to change without notice</li>
                      <li>• We may limit quantities purchased per customer</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Payment Terms</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Payment is required at the time of order</li>
                      <li>• We accept major credit cards, PayPal, and other approved payment methods</li>
                      <li>• All prices are in Canadian dollars (CAD) unless otherwise stated</li>
                      <li>• Applicable taxes will be added at checkout</li>
                      <li>• Payment authorization may be verified before processing</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Pricing</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• All prices include applicable taxes where required by law</li>
                      <li>• Promotional codes cannot be combined unless specified</li>
                      <li>• Gift card balances do not expire and are non-refundable</li>
                      <li>• We reserve the right to correct pricing errors</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping and Returns */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <ShoppingCart className="w-5 h-5 mr-2 text-primary" />
                    Shipping and Returns
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Shipping</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Shipping times are estimates and not guaranteed</li>
                      <li>• Risk of loss transfers to you upon delivery to the carrier</li>
                      <li>• You are responsible for providing accurate shipping information</li>
                      <li>• Additional fees may apply for remote or special delivery locations</li>
                      <li>• International orders may be subject to customs duties and fees</li>
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Returns</h4>
                    <ul className="text-sm text-muted-foreground space-y-2 pl-4">
                      <li>• Returns must be initiated within 30 days of delivery</li>
                      <li>• Items must be in original condition with tags attached</li>
                      <li>• Final sale items and certain categories cannot be returned</li>
                      <li>• Return shipping costs may apply unless item is defective</li>
                      <li>• Refunds will be processed to the original payment method</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Intellectual Property */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    Intellectual Property
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    All content on this website, including text, graphics, logos, images, and software, 
                    is the property of Stitch & Stone or its content suppliers and is protected by Canadian and international copyright laws.
                  </p>
                  <p className="text-muted-foreground">
                    You may not reproduce, distribute, display, or create derivative works from any content on this site 
                    without our express written permission. The Stitch & Stone name and logo are trademarks of our company.
                  </p>
                </CardContent>
              </Card>

              {/* Disclaimers */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-primary" />
                    Disclaimers and Limitations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Product Information</h4>
                    <p className="text-muted-foreground">
                      While we strive for accuracy, we do not warrant that product descriptions, colors, or other content 
                      is complete, reliable, current, or error-free. Colors may vary due to monitor settings and photography conditions.
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Limitation of Liability</h4>
                    <p className="text-muted-foreground">
                      Our liability for any claim related to your use of this website or products purchased shall not exceed 
                      the amount you paid for the specific product that is the subject of the claim.
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Third-Party Links</h4>
                    <p className="text-muted-foreground">
                      Our website may contain links to third-party websites. We are not responsible for the content, 
                      privacy policies, or practices of any third-party sites.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="shadow-soft bg-gradient-soft">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Scale className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-script text-primary mb-4">
                      Questions About These Terms?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      If you have any questions about these Terms of Service, please contact us.
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>Email: legal@stitchandstone.ca</p>
                      <p>Phone: 1-800-STITCH (784-8244)</p>
                      <p>
                        Mail: Legal Department, Stitch & Stone<br />
                        123 Main Street, Toronto, ON M1A 1A1, Canada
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

export default Terms;