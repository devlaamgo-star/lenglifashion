import { Truck, Package, RotateCcw, Shield, Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Shipping = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-soft py-20">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-script text-primary mb-6">
                Shipping & Returns
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                We make it easy to get your perfect pieces delivered quickly and returned hassle-free.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="secondary" className="px-4 py-2">
                  <Truck className="w-4 h-4 mr-2" />
                  Free shipping over $75
                </Badge>
                <Badge variant="secondary" className="px-4 py-2">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  30-day returns
                </Badge>
                <Badge variant="secondary" className="px-4 py-2">
                  <Shield className="w-4 h-4 mr-2" />
                  Secure packaging
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container-custom">
            <Tabs defaultValue="shipping" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="shipping">Shipping Information</TabsTrigger>
                <TabsTrigger value="returns">Returns & Exchanges</TabsTrigger>
              </TabsList>

              <TabsContent value="shipping" className="space-y-8">
                {/* Shipping Options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="shadow-soft hover:shadow-medium transition-all duration-300">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Truck className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle>Standard Shipping</CardTitle>
                      <CardDescription>5-7 business days</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-2xl font-semibold text-primary mb-2">$8.95</p>
                      <p className="text-sm text-muted-foreground">Free on orders over $75</p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-soft hover:shadow-medium transition-all duration-300 border-primary">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle>Express Shipping</CardTitle>
                      <CardDescription>2-3 business days</CardDescription>
                      <Badge className="w-fit mx-auto">Most Popular</Badge>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-2xl font-semibold text-primary mb-2">$15.95</p>
                      <p className="text-sm text-muted-foreground">Perfect for last-minute gifts</p>
                    </CardContent>
                  </Card>

                  <Card className="shadow-soft hover:shadow-medium transition-all duration-300">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Package className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle>Next Day</CardTitle>
                      <CardDescription>1 business day</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-2xl font-semibold text-primary mb-2">$25.95</p>
                      <p className="text-sm text-muted-foreground">Order by 2PM EST</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Shipping Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="shadow-soft">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <MapPin className="w-5 h-5 mr-2 text-primary" />
                        Shipping Locations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Canada</h4>
                        <p className="text-sm text-muted-foreground">
                          We ship to all provinces and territories. Remote locations may require additional time.
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">United States</h4>
                        <p className="text-sm text-muted-foreground">
                          We ship to all 50 states. International shipping rates apply.
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">International</h4>
                        <p className="text-sm text-muted-foreground">
                          Select international destinations available. Contact us for rates and delivery times.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-soft">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Package className="w-5 h-5 mr-2 text-primary" />
                        Packaging & Care
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Eco-Friendly Packaging</h4>
                        <p className="text-sm text-muted-foreground">
                          All orders are shipped in recyclable boxes with biodegradable packing materials.
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Garment Protection</h4>
                        <p className="text-sm text-muted-foreground">
                          Delicate items are wrapped in tissue paper and include care instruction cards.
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Gift Wrapping</h4>
                        <p className="text-sm text-muted-foreground">
                          Complimentary gift wrapping available with personalized message cards.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="returns" className="space-y-8">
                {/* Returns Policy */}
                <Card className="shadow-soft bg-gradient-soft">
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-script text-primary mb-4">
                        Hassle-Free Returns
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        We want you to love every piece. If it's not perfect, we'll make it right.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Clock className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">30 Days</h3>
                        <p className="text-sm text-muted-foreground">
                          Full return window from delivery date
                        </p>
                      </div>
                      
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <RotateCcw className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">Free Returns</h3>
                        <p className="text-sm text-muted-foreground">
                          Prepaid return labels included
                        </p>
                      </div>
                      
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Shield className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">Easy Process</h3>
                        <p className="text-sm text-muted-foreground">
                          Start your return online in minutes
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Return Process */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="shadow-soft">
                    <CardHeader>
                      <CardTitle>Return Requirements</CardTitle>
                      <CardDescription>
                        To ensure the best experience for all customers
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-foreground">Original Condition</p>
                          <p className="text-sm text-muted-foreground">
                            Items must be unworn, unwashed, and have all original tags attached.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-foreground">Within 30 Days</p>
                          <p className="text-sm text-muted-foreground">
                            Returns must be initiated within 30 days of delivery.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-foreground">Original Packaging</p>
                          <p className="text-sm text-muted-foreground">
                            Please include all original packaging and accessories.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-foreground">Receipt or Order Number</p>
                          <p className="text-sm text-muted-foreground">
                            Include your order confirmation or receipt.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-soft">
                    <CardHeader>
                      <CardTitle>How to Return</CardTitle>
                      <CardDescription>
                        Simple steps to process your return
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Badge variant="secondary" className="text-xs">1</Badge>
                        <div>
                          <p className="font-medium text-foreground">Start Online</p>
                          <p className="text-sm text-muted-foreground">
                            Visit our returns page and enter your order information.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Badge variant="secondary" className="text-xs">2</Badge>
                        <div>
                          <p className="font-medium text-foreground">Print Label</p>
                          <p className="text-sm text-muted-foreground">
                            Download and print your prepaid return shipping label.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Badge variant="secondary" className="text-xs">3</Badge>
                        <div>
                          <p className="font-medium text-foreground">Pack & Ship</p>
                          <p className="text-sm text-muted-foreground">
                            Package your items and drop off at any courier location.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Badge variant="secondary" className="text-xs">4</Badge>
                        <div>
                          <p className="font-medium text-foreground">Get Refunded</p>
                          <p className="text-sm text-muted-foreground">
                            Receive your refund within 5-7 business days of receipt.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Special Cases */}
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle>Exchanges & Special Cases</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Size Exchanges</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Need a different size? We offer free size exchanges within 30 days.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Same item, different size only</li>
                        <li>• Subject to availability</li>
                        <li>• Expedited processing</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Final Sale Items</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Some items are marked as final sale and cannot be returned.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Sale items over 50% off</li>
                        <li>• Intimates and swimwear</li>
                        <li>• Custom or personalized items</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Shipping;