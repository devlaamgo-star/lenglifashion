import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Package, Truck, Home, Mail } from 'lucide-react';
import { useCart, Order } from '@/contexts/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { orders, formatCurrency } = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  
  const orderId = searchParams.get('order');

  useEffect(() => {
    if (!orderId) {
      navigate('/');
      return;
    }

    const foundOrder = orders.find(o => o.id === orderId);
    if (!foundOrder) {
      navigate('/');
      return;
    }

    setOrder(foundOrder);
  }, [orderId, orders, navigate]);

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-16">
          <div className="max-w-2xl mx-auto text-center">
            <p>Loading order details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground text-lg">
              Thank you for your purchase. Please complete your payment using the instructions below.
            </p>
          </div>

          {/* E-Transfer Instructions */}
          <div className="max-w-2xl mx-auto mb-8">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-800">
                  <Mail className="h-5 w-5" />
                  Payment Instructions - Interac e-Transfer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-3">1. Send an E-Transfer to:</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> Guangzhou Lengli Trading Co., Ltd.</div>
                    <div><strong>Email:</strong> order@lenglifashion.com</div>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-3">2. Transaction Note:</h3>
                  <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                    <p className="text-sm font-mono text-blue-800">
                      <strong>Include only your order number:</strong> {order.id}
                    </p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-3">3. Security Question:</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Question:</strong> Any question</div>
                    <div><strong>Answer:</strong> email us the answer, thank you!</div>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    <strong>Important:</strong> Your order will be processed once we receive your e-transfer. 
                    You will receive a confirmation email when payment is complete.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Details */}
            <div className="space-y-6">
              {/* Order Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Order Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="font-medium">Order Number:</span>
                    <span className="font-mono text-sm">{order.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Order Date:</span>
                    <span>{orderDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Status:</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {order.status === 'completed' ? 'Confirmed' : order.status}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Shipping Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <p className="font-medium">
                      {order.user.contact?.firstName} {order.user.contact?.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{order.user.shipping?.address}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.user.shipping?.city}, {order.user.shipping?.state} {order.user.shipping?.zip}
                    </p>
                    <p className="text-sm text-muted-foreground">{order.user.shipping?.country}</p>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground">
                      <strong>Estimated Delivery:</strong> 3-5 business days
                    </p>
                    <p className="text-sm text-muted-foreground">
                      You'll receive a tracking number via email once your order ships.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm">
                      <strong>Email:</strong> {order.user.contact?.email}
                    </p>
                    <p className="text-sm">
                      <strong>Phone:</strong> {order.user.contact?.phone}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t mt-4">
                    <p className="text-sm text-muted-foreground">
                      A confirmation email has been sent to your email address with order details and tracking information.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Items */}
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-2">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(item.price)} × {item.qty}
                          </p>
                        </div>
                        <div className="text-sm font-medium">
                          {formatCurrency(item.price * item.qty)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatCurrency(order.totals.subtotal)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>{formatCurrency(order.totals.shipping)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>{formatCurrency(order.totals.tax)}</span>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>{formatCurrency(order.totals.total)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle>What's Next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">1</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Order Confirmation</p>
                        <p className="text-xs text-muted-foreground">
                          You'll receive an email confirmation shortly
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">2</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Processing</p>
                        <p className="text-xs text-muted-foreground">
                          We'll prepare your order for shipping
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">3</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Shipping</p>
                        <p className="text-xs text-muted-foreground">
                          Your order will be shipped with tracking info
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button asChild size="lg" className="flex-1 max-w-xs">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>
            </Button>
            
            <Button variant="outline" size="lg" className="flex-1 max-w-xs" asChild>
              <Link to="/track-order">
                <Package className="mr-2 h-4 w-4" />
                Track Order
              </Link>
            </Button>
          </div>

          {/* Support Info */}
          <div className="text-center mt-8 p-6 bg-secondary/50 rounded-lg">
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              If you have any questions about your order, please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <Link 
                to="/contact" 
                className="text-primary hover:underline font-medium"
              >
                Contact Support
              </Link>
              <Link 
                to="/shipping" 
                className="text-primary hover:underline font-medium"
              >
                Shipping Info
              </Link>
              <Link 
                to="/faq" 
                className="text-primary hover:underline font-medium"
              >
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderSuccess;
