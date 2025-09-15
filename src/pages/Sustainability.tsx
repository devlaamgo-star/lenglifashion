import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Sustainability = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-custom py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
            Sustainability
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At Stitch & Stone, we believe fashion should be a force for good. 
            Our commitment to sustainability guides every decision we make.
          </p>
        </section>

        {/* Mission Statement */}
        <section className="bg-secondary rounded-lg p-12 mb-16 text-center">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
            Our Sustainability Mission
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We're committed to creating a more sustainable fashion industry by supporting ethical brands, 
            reducing waste, and empowering conscious consumers to make informed choices that benefit 
            both people and the planet.
          </p>
        </section>

        {/* Key Initiatives */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Our Sustainability Initiatives
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-foreground text-xl">🌱</span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">Ethical Sourcing</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  We partner exclusively with brands that share our values of fair labor practices, 
                  ethical manufacturing, and environmental responsibility.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Fair Trade</Badge>
                  <Badge variant="secondary">Living Wages</Badge>
                  <Badge variant="secondary">Safe Working Conditions</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-foreground text-xl">♻️</span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">Sustainable Materials</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  We prioritize clothing made from organic, recycled, and sustainable materials 
                  that have a lower environmental impact.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Organic Cotton</Badge>
                  <Badge variant="secondary">Recycled Polyester</Badge>
                  <Badge variant="secondary">Tencel</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-foreground text-xl">📦</span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">Eco-Friendly Packaging</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  All our packaging is recyclable, biodegradable, or made from recycled materials. 
                  We're constantly innovating to reduce waste.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">100% Recyclable</Badge>
                  <Badge variant="secondary">Biodegradable</Badge>
                  <Badge variant="secondary">Minimal Packaging</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-foreground text-xl">🚚</span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">Carbon Neutral Shipping</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  We offset the carbon footprint of all our shipments and work with carriers 
                  committed to sustainable delivery practices.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Carbon Offset</Badge>
                  <Badge variant="secondary">Local Delivery</Badge>
                  <Badge variant="secondary">Consolidated Shipping</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Impact Stats */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Our Impact in 2024
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2,500</div>
              <div className="text-muted-foreground">Plastic bottles recycled into clothing</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Carbon neutral shipping</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">85%</div>
              <div className="text-muted-foreground">Sustainable materials</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Ethical brand partnerships</div>
            </div>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Certifications */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Our Certifications & Partnerships
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold">B</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">B Corp Certified</h3>
                <p className="text-muted-foreground text-sm">
                  We meet the highest standards of social and environmental performance, 
                  accountability, and transparency.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold">🌍</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">1% for the Planet</h3>
                <p className="text-muted-foreground text-sm">
                  We donate 1% of our annual revenue to environmental organizations 
                  working to protect our planet.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold">♻️</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">Circular Fashion</h3>
                <p className="text-muted-foreground text-sm">
                  Partner with take-back programs and upcycling initiatives to keep 
                  clothing out of landfills.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Sustainability;