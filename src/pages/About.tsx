import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const About = () => {
  return <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-custom py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
            Our Story
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover the passion, craftsmanship, and vision behind Stitch & Stone. 
            Every piece tells a story of quality, sustainability, and timeless style.
          </p>
        </section>

        {/* Story Content */}
        <section className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-foreground">
              Founded on Passion
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Stitch & Stone was born from a simple belief: fashion should be both beautiful and responsible. 
              Founded in 2018 by Sarah Mitchell, our boutique began as a small studio in the heart of Toronto, 
              where each piece was carefully curated with an eye for quality and timeless design.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              What started as a passion project has grown into a beloved destination for women who value 
              craftsmanship, sustainability, and style that transcends seasons. We believe that every 
              woman deserves clothing that makes her feel confident, comfortable, and authentically herself.
            </p>
          </div>
          
          <div className="bg-secondary rounded-lg p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-foreground font-script text-3xl font-bold">S&S</span>
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">Est. 2018</h3>
              <p className="text-muted-foreground">Toronto, Canada</p>
            </div>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Our Values
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-2xl">♡</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-4">Quality First</h3>
                <p className="text-muted-foreground">
                  We carefully select each piece for its exceptional craftsmanship, 
                  ensuring every item in our collection meets our high standards for quality and durability.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-2xl">🌱</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-4">Sustainable Fashion</h3>
                <p className="text-muted-foreground">
                  Environmental responsibility is at the heart of what we do. We partner with 
                  ethical brands and support sustainable practices throughout our supply chain.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-2xl">✨</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-4">Timeless Style</h3>
                <p className="text-muted-foreground">
                  We believe in creating a wardrobe that transcends trends. Our curated 
                  collections focus on versatile pieces that work beautifully together season after season.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Meet Our Team
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👩‍🎨</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">Sarah Mitchell</h3>
                <p className="text-primary font-medium mb-3">Founder & Creative Director</p>
                <p className="text-muted-foreground text-sm">
                  With over 15 years in fashion retail, Sarah brings her passion for sustainable 
                  style and eye for quality to every collection.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👩‍💼</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">Emma Chen</h3>
                <p className="text-primary font-medium mb-3">Buying Director</p>
                <p className="text-muted-foreground text-sm">
                  Emma's keen eye for emerging trends and commitment to ethical sourcing 
                  ensures our collections are both stylish and responsible.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-24 h-24 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👨‍💻</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">Alex Rodriguez</h3>
                <p className="text-primary font-medium mb-3">Customer Experience Manager</p>
                <p className="text-muted-foreground text-sm">
                  Alex ensures every customer feels valued and supported, from browsing 
                  to styling advice and post-purchase care.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-secondary rounded-lg p-12 text-center">
          
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Be part of our journey towards more conscious fashion. Follow us on social media, 
            sign up for our newsletter, and discover pieces that celebrate your unique style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
              Shop Our Collections
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
              Subscribe to Newsletter
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default About;