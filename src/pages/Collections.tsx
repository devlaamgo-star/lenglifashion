import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Filter, Grid, List, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, getProductsByCategory } from "@/data/products";

const Collections = () => {
  const { category = "all" } = useParams<{ category: string }>();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [productsPerPage, setProductsPerPage] = useState(12);
  const [filters, setFilters] = useState({
    priceRange: "",
    brand: "",
    size: "",
    color: "",
    onSale: false,
  });

  // Get products based on category
  const getFilteredProducts = () => {
    let categoryProducts = getProductsByCategory(category);
    let filteredProducts = category === "all" || categoryProducts.length === 0 ? products : categoryProducts;
    
    // Apply filters
    if (filters.onSale) {
      filteredProducts = filteredProducts.filter(p => p.isOnSale);
    }
    
    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "rating":
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Randomize products for featured/default order
        filteredProducts = [...filteredProducts].sort(() => Math.random() - 0.5);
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

  const getCategoryTitle = () => {
    switch (category) {
      case "outerwear":
        return "Outerwear";
      case "dresses":
        return "Dresses & Jumpers";
      case "sweaters":
        return "Sweaters & Cardigans";
      case "accessories":
        return "Accessories";
      case "sale":
        return "Sale Items";
      default:
        return "All Products";
    }
  };

  const getCategoryDescription = () => {
    switch (category) {
      case "outerwear":
        return "Shop our collection of beautiful outerwear pieces to keep you stylish through every season.";
      case "dresses":
        return "Dare to be different this season with our lovely dress collection, perfect for every occasion.";
      case "sweaters":
        return "Cozy up in style with our soft knit collection of sweaters and cardigans.";
      case "accessories":
        return "Complete your look with our carefully selected accessories.";
      case "sale":
        return "Don't miss out on these amazing deals! Limited time offers on selected items.";
      default:
        return "Discover our complete collection of women's clothing and accessories.";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-soft section-padding">
        <div className="container-custom text-center">
          <nav className="flex justify-center mb-6">
            <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-foreground">{getCategoryTitle()}</li>
            </ol>
          </nav>
          
          <h1 className="text-5xl font-script text-primary mb-4">{getCategoryTitle()}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {getCategoryDescription()}
          </p>
        </div>
      </section>

      {/* Filters and Products */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 p-4 bg-card rounded-lg border">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
              
              <div className="flex items-center gap-2">
                <Checkbox
                  id="sale"
                  checked={filters.onSale}
                  onCheckedChange={(checked) => 
                    setFilters(prev => ({ ...prev, onSale: checked as boolean }))
                  }
                />
                <label htmlFor="sale" className="text-sm">On Sale</label>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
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
              Showing {displayedProducts.length} of {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
            </p>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1"
          }`}>
            {displayedProducts.map((product) => (
              <div key={product.id} className="animate-slide-up">
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or browse our other collections.
              </p>
              <Button variant="outline-warm" asChild>
                <Link to="/">
                  Return to Home
                </Link>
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
                Load More Products
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Collections;