import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Search, Package, Truck, CheckCircle, Clock, MapPin, Mail, Phone } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

const OrderTracking = () => {
  const { orders, formatCurrency } = useCart();
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!orderNumber.trim() || !email.trim()) {
      toast.error('Please enter both order number and email');
      return;
    }

    setIsSearching(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Find order in local storage
      const foundOrder = orders.find(order => 
        order.id === orderNumber.trim() && 
        order.user.contact?.email?.toLowerCase() === email.trim().toLowerCase()
      );

      if (foundOrder) {
        setSearchedOrder(foundOrder);
        toast.success('Order found successfully!');
      } else {
        setSearchedOrder(null);
        toast.error('Order not found. Please check your order number and email.');
      }
    } catch (error) {
      toast.error('Error searching for order. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const getOrderStatus = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: 'Pending Payment', color: 'bg-yellow-100 text-yellow-800', icon: Clock };
      case 'completed':
        return { label: 'Payment Received', color: 'bg-green-100 text-green-800', icon: CheckCircle };
      case 'processing':
        return { label: 'Processing', color: 'bg-blue-100 text-blue-800', icon: Package };
      case 'shipped':
        return { label: 'Shipped', color: 'bg-purple-100 text-purple-800', icon: Truck };
      case 'delivered':
        return { label: 'Delivered', color: 'bg-green-100 text-green-800', icon: CheckCircle };
      default:
        return { label: 'Unknown', color: 'bg-gray-100 text-gray-800', icon: Clock };
    }
  };

  const getTrackingSteps = (status: string) => {
    const steps = [
      { id: 1, title: 'Order Placed', description: 'Your order has been confirmed', completed: true },
      { id: 2, title: 'Payment Processing', description: 'Waiting for e-transfer payment', completed: status !== 'pending' },
      { id: 3, title: 'Preparing Order', description: 'Your items are being prepared', completed: ['processing', 'shipped', 'delivered'].includes(status) },
      { id: 4, title: 'Shipped', description: 'Your order is on its way', completed: ['shipped', 'delivered'].includes(status) },
      { id: 5, title: 'Delivered', description: 'Order has been delivered', completed: status === 'delivered' },
    ];

    return steps;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
            <p className="text-muted-foreground">
              Enter your order number and email address to track your order status
            </p>
          </div>

          {/* Search Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Find Your Order
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="orderNumber">Order Number</Label>
                    <Input
                      id="orderNumber"
                      placeholder="e.g., SS-1726356000000-abc123"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" disabled={isSearching} className="w-full md:w-auto">
                  {isSearching ? (
                    <>
                      <Search className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Track Order
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Order Details */}
          {searchedOrder && (
            <div className="space-y-6">
              {/* Order Info */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Order Details</CardTitle>
                    <Badge className={getOrderStatus(searchedOrder.status).color}>
                      {React.createElement(getOrderStatus(searchedOrder.status).icon, { className: 'mr-1 h-3 w-3' })}
                      {getOrderStatus(searchedOrder.status).label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Order Number</p>
                      <p className="font-mono text-sm">{searchedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Order Date</p>
                      <p className="text-sm">{formatDate(searchedOrder.createdAt)}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
                      <p className="text-sm font-semibold">{formatCurrency(searchedOrder.totals.total)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {getTrackingSteps(searchedOrder.status).map((step, index) => (
                      <div key={step.id} className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            step.completed 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-gray-200 text-gray-500'
                          }`}>
                            {step.completed ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : (
                              <span className="text-xs font-semibold">{step.id}</span>
                            )}
                          </div>
                          {index < getTrackingSteps(searchedOrder.status).length - 1 && (
                            <div className={`w-0.5 h-8 mx-auto mt-2 ${
                              step.completed ? 'bg-primary' : 'bg-gray-200'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${
                            step.completed ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            {step.title}
                          </p>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Instructions (if pending) */}
              {searchedOrder.status === 'pending' && (
                <Card className="border-yellow-200 bg-yellow-50">
                  <CardHeader>
                    <CardTitle className="text-yellow-800">Payment Required</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border border-yellow-200">
                      <h3 className="font-semibold text-yellow-900 mb-3">Send an E-Transfer to:</h3>
                      <div className="space-y-2 text-sm">
                        <div><strong>Name:</strong> Guangzhou Lengli Trading Co., Ltd.</div>
                        <div><strong>Email:</strong> order@lenglifashion.com</div>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-yellow-200">
                      <h3 className="font-semibold text-yellow-900 mb-3">Transaction Note:</h3>
                      <div className="bg-yellow-100 p-3 rounded border border-yellow-300">
                        <p className="text-sm font-mono text-yellow-800">
                          <strong>Include only your order number:</strong> {searchedOrder.id}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border border-yellow-200">
                      <h3 className="font-semibold text-yellow-900 mb-3">Security Question:</h3>
                      <div className="space-y-2 text-sm">
                        <div><strong>Question:</strong> Any question</div>
                        <div><strong>Answer:</strong> email us the answer, thank you!</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle>Items Ordered</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {searchedOrder.items.map((item: any) => (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(item.price)} × {item.qty}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(item.price * item.qty)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{formatCurrency(searchedOrder.totals.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>{formatCurrency(searchedOrder.totals.shipping)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax</span>
                      <span>{formatCurrency(searchedOrder.totals.tax)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>{formatCurrency(searchedOrder.totals.total)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    <p className="font-medium">
                      {searchedOrder.user.contact?.firstName} {searchedOrder.user.contact?.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{searchedOrder.user.shipping?.address}</p>
                    <p className="text-sm text-muted-foreground">
                      {searchedOrder.user.shipping?.city}, {searchedOrder.user.shipping?.state} {searchedOrder.user.shipping?.zip}
                    </p>
                    <p className="text-sm text-muted-foreground">{searchedOrder.user.shipping?.country}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    If you have any questions about your order, please don't hesitate to contact us.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">order@lenglifashion.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">+86 19237287306</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Recent Orders for logged-in users */}
          {orders.length > 0 && !searchedOrder && (
            <Card>
              <CardHeader>
                <CardTitle>Your Recent Orders</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Click on any order number to view details
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {orders.slice(-5).reverse().map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-3 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => {
                        setOrderNumber(order.id);
                        setEmail(order.user.contact?.email || '');
                        setSearchedOrder(order);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-sm font-mono">{order.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(order.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{formatCurrency(order.totals.total)}</p>
                        <Badge className={`${getOrderStatus(order.status).color} text-xs`}>
                          {getOrderStatus(order.status).label}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderTracking;
