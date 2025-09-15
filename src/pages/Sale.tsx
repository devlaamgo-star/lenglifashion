import { useState } from "react";
import { Filter, Grid, List, SlidersHorizontal, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Sale = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [productsPerPage, setProductsPerPage] = useState(12);
  
  // Filter products to show only sale items
  const saleProducts = products.filter(product => product.isOnSale);
  
  const getFilteredProducts = () => {
    let filteredProducts = [...saleProducts];
    
    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        filteredProducts.sort((a, b) => {
          const discountA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) * 100 : 0;
          const discountB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) * 100 : 0;
          return discountB - discountA;
        });
        break;
      case "rating":
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Randomize products for featured order
        filteredProducts = filteredProducts.sort(() => Math.random() - 0.5);
        break;
    }
    
    return filteredProducts;
  };

  const filteredProducts = getFilteredProducts();
  const displayedProducts = filteredProducts.slice(0, productsPerPage);
  const hasMoreProducts = filteredProducts.length > productsPerPage;

  const loadMoreProducts = () => {
    setProductsPerPage(prev => prev + 12);
  };

  const calculateDiscount = (originalPrice?: number, salePrice?: number) => {
    if (!originalPrice || !salePrice) return 0;
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Sale Hero Section */}
      <section className="bg-gradient-to-r from-red-500 to-pink-500 text-white section-padding">
        <div className="container-custom text-center">
          <div className="flex items-center justify-center mb-6">
            <Percent className="h-12 w-12 mr-4" />
            <h1 className="text-6xl font-script">Sale</h1>
          </div>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Don't miss out on these amazing deals! Limited time offers on selected items.
          </p>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            Up to 50% Off Selected Items
          </Badge>
        </div>
      </section>

      {/* Sale Stats */}
      <section className="py-8 bg-muted/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">{saleProducts.length}</div>
              <div className="text-muted-foreground">Items on Sale</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">50%</div>
              <div className="text-muted-foreground">Max Discount</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">7</div>
              <div className="text-muted-foreground">Days Left</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Sale Products Section */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 p-4 bg-card rounded-lg border">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Badge variant="outline" className="text-red-600 border-red-200">
                Sale Items Only
              </Badge>
            </div>

            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="discount">Biggest Discount</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {displayedProducts.length} of {filteredProducts.length} sale {filteredProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1"
          }`}>
            {displayedProducts.map((product) => (
              <div key={product.id} className="animate-fade-in">
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Percent className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No sale items available</h3>
              <p className="text-muted-foreground mb-6">
                Check back later for amazing deals and discounts!
              </p>
              <Button variant="outline-warm" onClick={() => window.location.href = "/"}>
                Browse All Products
              </Button>
            </div>
          )}

          {/* Load More Button */}
          {hasMoreProducts && (
            <div className="text-center mt-12">
              <Button 
                variant="outline-warm" 
                size="lg"
                onClick={loadMoreProducts}
              >
                Load More Sale Items
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sale;