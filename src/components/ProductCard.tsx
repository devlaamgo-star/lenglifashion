import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  description?: string;
  originalPrice?: number;
  isOnSale?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  slug,
  name,
  price,
  image,
  category,
  description,
  originalPrice,
  isOnSale = false
}) => {
  const { addToCart, buyNow, formatCurrency } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const item = {
      id,
      title: name,
      price,
      image
    };
    
    addToCart(item, 1);
    toast.success(`Added ${name} to cart!`, {
      description: 'View your cart to continue shopping',
      action: {
        label: 'View Cart',
        onClick: () => navigate('/cart')
      }
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const item = {
      id,
      title: name,
      price,
      image
    };
    
    buyNow(item);
    navigate('/checkout');
  };

  const handleCardClick = () => {
    navigate(`/product/${slug}`);
  };

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
      onClick={handleCardClick}
    >
      <div className="aspect-square overflow-hidden relative">
        {isOnSale && (
          <div className="absolute top-2 left-2 z-10 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
            SALE
          </div>
        )}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      <CardContent className="p-4 space-y-3">
        {category && (
          <span className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
            {category}
          </span>
        )}
        
        <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
          {name}
        </h3>
        
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-primary">
            {formatCurrency(price)}
          </span>
        </div>
        
        <div className="flex gap-2 pt-2">
          <Button
            onClick={handleAddToCart}
            className="flex-1 h-10"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          
          <Button
            onClick={handleBuyNow}
            variant="secondary"
            className="flex-1 h-10"
            size="sm"
          >
            <Zap className="w-4 h-4 mr-2" />
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
