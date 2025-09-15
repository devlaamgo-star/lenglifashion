import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Brands = () => {
  const brands = [
    {
      name: "Everlane",
      description: "Radical transparency meets timeless design in every piece from this California-based brand.",
      specialties: ["Basics", "Outerwear", "Denim"],
      sustainability: "100% organic cotton, ethical factories",
      priceRange: "$$",
      featured: true
    },
    {
      name: "Ganni",
      description: "Danish fashion house creating effortless, contemporary pieces with a Scandinavian twist.",
      specialties: ["Dresses", "Knitwear", "Accessories"],
      sustainability: "Certified organic fabrics, responsible wool",
      priceRange: "$$$",
      featured: true
    },
    {
      name: "Kotn",
      description: "Egyptian cotton specialists creating luxurious basics with complete supply chain transparency.",
      specialties: ["Cotton Basics", "Loungewear", "Sleepwear"],
      sustainability: "Direct trade, sustainable farming",
      priceRange: "$$",
      featured: false
    },
    {
      name: "Reformation",
      description: "Vintage-inspired pieces made sustainably in their own facilities in Los Angeles.",
      specialties: ["Dresses", "Denim", "Vintage Revival"],
      sustainability: "Deadstock fabrics, carbon neutral",
      priceRange: "$$$",
      featured: true
    },
    {
      name: "Eileen Fisher",
      description: "Timeless, minimalist designs crafted with attention to sustainability and ethical practices.",
      specialties: ["Workwear", "Linen", "Minimalist"],
      sustainability: "Organic fibers, take-back program",
      priceRange: "$$$$",
      featured: false
    },
    {
      name: "Madewell",
      description: "Denim experts and casual wear favorites with a focus on quality and craftsmanship.",
      specialties: ["Denim", "Casual Wear", "Accessories"],
      sustainability: "Sustainable denim, recycled materials",
      priceRange: "$$",
      featured: false
    },
    {
      name: "Arket",
      description: "Modern essentials for men, women, and children with a focus on function and timeless design.",
      specialties: ["Essentials", "Outerwear", "Home"],
      sustainability: "Sustainable materials, circular design",
      priceRange: "$$",
      featured: false
    },
    {
      name: "Nanushka",
      description: "Contemporary Hungarian brand known for innovative vegan leather and modern silhouettes.",
      specialties: ["Vegan Leather", "Outerwear", "Contemporary"],
      sustainability: "Vegan alternatives, responsible production",
      priceRange: "$$$",
      featured: true
    }
  ];

  const featuredBrands = brands.filter(brand => brand.featured);
  const allBrands = brands;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container-custom py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
            Our Brand Partners
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We carefully curate relationships with brands that share our commitment to quality, 
            sustainability, and ethical practices. Each partnership reflects our values and dedication 
            to conscious fashion.
          </p>
        </section>

        {/* Featured Brands */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-8">
            Featured Brands
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {featuredBrands.map((brand, index) => (
              <Card key={index} className="p-8 hover:shadow-medium transition-shadow">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-heading font-bold text-foreground">{brand.name}</h3>
                    <Badge variant="secondary">{brand.priceRange}</Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {brand.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Specialties:</h4>
                      <div className="flex flex-wrap gap-2">
                        {brand.specialties.map((specialty, idx) => (
                          <Badge key={idx} variant="outline">{specialty}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Sustainability:</h4>
                      <p className="text-sm text-muted-foreground">{brand.sustainability}</p>
                    </div>
                  </div>
                  
                  <Button className="w-full mt-6">
                    Shop {brand.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-16" />

        {/* All Brands */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-8">
            All Our Partners
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {allBrands.map((brand, index) => (
              <Card key={index} className="p-6 hover:shadow-medium transition-shadow">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-heading font-bold text-foreground">{brand.name}</h3>
                    <Badge variant="secondary" className="text-xs">{brand.priceRange}</Badge>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {brand.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex flex-wrap gap-1">
                        {brand.specialties.slice(0, 2).map((specialty, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">{specialty}</Badge>
                        ))}
                        {brand.specialties.length > 2 && (
                          <Badge variant="outline" className="text-xs">+{brand.specialties.length - 2}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    Explore
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-16" />

        {/* Partnership Criteria */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Our Partnership Standards
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-xl">🌱</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-4">Sustainability Commitment</h3>
                <p className="text-muted-foreground text-sm">
                  Every brand partner must demonstrate measurable commitment to environmental 
                  responsibility and sustainable practices throughout their supply chain.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-xl">⚖️</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-4">Ethical Production</h3>
                <p className="text-muted-foreground text-sm">
                  We require transparency in manufacturing processes, fair labor practices, 
                  and adherence to ethical workplace standards for all workers.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground text-xl">💎</span>
                </div>
                <h3 className="font-heading font-bold text-foreground mb-4">Quality Excellence</h3>
                <p className="text-muted-foreground text-sm">
                  Our standards for craftsmanship, materials, and design ensure that every 
                  piece meets our commitment to lasting quality and timeless style.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-secondary rounded-lg p-12 text-center">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
            Discover Your New Favorite Brand
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our carefully curated collection of brands and find pieces that align 
            with your values and style. Each purchase supports ethical fashion and sustainable practices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Shop All Brands
            </Button>
            <Button variant="outline" size="lg">
              Contact Us About Partnerships
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Brands;