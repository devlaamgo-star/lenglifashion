import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/data/products";
import heroBarn from "@/assets/hero-barn.jpg";
import outerwearCollection from "@/assets/new-outerwear-collection.jpg";
import dressesCollection from "@/assets/new-dresses-collection.jpg";
import sweatersCollection from "@/assets/new-sweaters-collection.jpg";
import accessoriesCollection from "@/assets/accessories-collection.jpg";

const Index = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBarn})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="animate-fade-in">
            <h1 className="text-hero mb-6">
              STITCH & STONE
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 font-light mb-8">
              a style for every story
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/collections/new-arrivals">
                  Shop New Arrivals
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline-warm" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                Explore Collections
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section-padding bg-gradient-soft">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-script text-primary mb-4">Shop by Collection</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our carefully curated collections, each telling its own unique story through beautiful, sustainable fashion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Outerwear Collection */}
            <div className="card-collection group">
              <div className="relative overflow-hidden h-80">
                <img
                  src={outerwearCollection}
                  alt="Outerwear Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-script text-white mb-2">Outerwear</h3>
                  <p className="text-white/90 text-sm mb-4">Shop our collection of outerwear!</p>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/collections/outerwear">
                      Shop Collection
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Dresses Collection */}
            <div className="card-collection group">
              <div className="relative overflow-hidden h-80">
                <img
                  src={dressesCollection}
                  alt="Dresses & Jumpers Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-script text-white mb-2">Dresses & Jumpers</h3>
                  <p className="text-white/90 text-sm mb-4">Dare to be different this season with our lovely dress collection!</p>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/collections/dresses">
                      Shop Collection
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Sweaters Collection */}
            <div className="card-collection group">
              <div className="relative overflow-hidden h-80">
                <img
                  src={sweatersCollection}
                  alt="Sweaters & Cardigans Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-script text-white mb-2">Sweaters & Cardigans</h3>
                  <p className="text-white/90 text-sm mb-4">Cozy up in style with our soft knit collection</p>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/collections/sweaters">
                      Shop Collection
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Accessories Collection */}
            <div className="card-collection group">
              <div className="relative overflow-hidden h-80">
                <img
                  src={accessoriesCollection}
                  alt="Accessories Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-script text-white mb-2">Accessories</h3>
                  <p className="text-white/90 text-sm mb-4">Complete your look with our curated accessories</p>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/collections/accessories">
                      Shop Collection
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-script text-primary mb-4">Featured Products</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hand-picked pieces that embody our commitment to quality, style, and storytelling through fashion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="animate-slide-up">
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline-warm" size="lg" asChild>
              <Link to="/collections/all">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-soft">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-script text-primary mb-4">Why Choose Stitch & Stone</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Curated with Love</h3>
              <p className="text-muted-foreground">
                Every piece in our collection is hand-selected for its quality, style, and ability to tell your unique story.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Quality</h3>
              <p className="text-muted-foreground">
                We partner with trusted brands and artisans who share our commitment to exceptional craftsmanship and materials.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personal Styling</h3>
              <p className="text-muted-foreground">
                Our team is here to help you find pieces that not only look great but feel authentically you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-script mb-4">Stay Connected</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Be the first to know about new arrivals, exclusive sales, and styling tips. Join our community of style storytellers.
          </p>
          <Button variant="secondary" size="lg">
            Join Our Newsletter
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
