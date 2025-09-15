import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Banknote, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

interface FormData {
  contact: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shipping: {
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  billing: {
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    sameAsShipping: boolean;
  };
  payment: {
    acceptedTerms: boolean;
  };
}

interface FormErrors {
  [key: string]: string;
}

const Checkout = () => {
  const { 
    items, 
    getTotals, 
    formatCurrency, 
    user,
    setUser,
    addOrder,
    clearCart,
    generateOrderId 
  } = useCart();
  const navigate = useNavigate();
  const totals = getTotals();
  
  const [formData, setFormData] = useState<FormData>({
    contact: {
      firstName: user.contact?.firstName || '',
      lastName: user.contact?.lastName || '',
      email: user.contact?.email || '',
      phone: user.contact?.phone || ''
    },
    shipping: {
      address: user.shipping?.address || '',
      city: user.shipping?.city || '',
      state: user.shipping?.state || '',
      zip: user.shipping?.zip || '',
      country: user.shipping?.country || 'US'
    },
    billing: {
      address: user.billing?.address || '',
      city: user.billing?.city || '',
      state: user.billing?.state || '',
      zip: user.billing?.zip || '',
      country: user.billing?.country || 'US',
      sameAsShipping: user.billing?.sameAsShipping ?? true
    },
    payment: {
      acceptedTerms: false
    }
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
    }
  }, [items, navigate]);

  const handleInputChange = (section: keyof FormData, field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));

    // Clear error when user starts typing
    const errorKey = `${section}.${field}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Contact validation
    if (!formData.contact.firstName.trim()) newErrors['contact.firstName'] = 'First name is required';
    if (!formData.contact.lastName.trim()) newErrors['contact.lastName'] = 'Last name is required';
    if (!formData.contact.email.trim()) newErrors['contact.email'] = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.contact.email)) newErrors['contact.email'] = 'Email is invalid';
    if (!formData.contact.phone.trim()) newErrors['contact.phone'] = 'Phone number is required';

    // Shipping validation
    if (!formData.shipping.address.trim()) newErrors['shipping.address'] = 'Address is required';
    if (!formData.shipping.city.trim()) newErrors['shipping.city'] = 'City is required';
    if (!formData.shipping.state.trim()) newErrors['shipping.state'] = 'State is required';
    if (!formData.shipping.zip.trim()) newErrors['shipping.zip'] = 'ZIP code is required';

    // Billing validation (if not same as shipping)
    if (!formData.billing.sameAsShipping) {
      if (!formData.billing.address.trim()) newErrors['billing.address'] = 'Billing address is required';
      if (!formData.billing.city.trim()) newErrors['billing.city'] = 'Billing city is required';
      if (!formData.billing.state.trim()) newErrors['billing.state'] = 'Billing state is required';
      if (!formData.billing.zip.trim()) newErrors['billing.zip'] = 'Billing ZIP code is required';
    }

    // Payment validation
    if (!formData.payment.acceptedTerms) newErrors['payment.acceptedTerms'] = 'You must accept the payment terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Save user data
      const userData = {
        contact: formData.contact,
        shipping: formData.shipping,
        billing: formData.billing.sameAsShipping 
          ? { ...formData.shipping, sameAsShipping: true }
          : formData.billing
      };
      setUser(userData);

      // Create order
      const orderId = generateOrderId();
      const order = {
        id: orderId,
        items: [...items],
        totals,
        user: userData,
        createdAt: new Date().toISOString(),
        status: 'completed' as const
      };

      addOrder(order);
      clearCart();

      toast.success('Order placed successfully!');
      navigate(`/order-success?order=${orderId}`);

    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D+/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container-custom py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Button variant="ghost" onClick={() => navigate('/cart')} className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Cart
            </Button>
            <h1 className="text-3xl font-bold">Checkout</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.contact.firstName}
                          onChange={(e) => handleInputChange('contact', 'firstName', e.target.value)}
                          className={errors['contact.firstName'] ? 'border-destructive' : ''}
                        />
                        {errors['contact.firstName'] && (
                          <p className="text-sm text-destructive mt-1">{errors['contact.firstName']}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.contact.lastName}
                          onChange={(e) => handleInputChange('contact', 'lastName', e.target.value)}
                          className={errors['contact.lastName'] ? 'border-destructive' : ''}
                        />
                        {errors['contact.lastName'] && (
                          <p className="text-sm text-destructive mt-1">{errors['contact.lastName']}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.contact.email}
                        onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                        className={errors['contact.email'] ? 'border-destructive' : ''}
                      />
                      {errors['contact.email'] && (
                        <p className="text-sm text-destructive mt-1">{errors['contact.email']}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={formData.contact.phone}
                        onChange={(e) => handleInputChange('contact', 'phone', e.target.value)}
                        className={errors['contact.phone'] ? 'border-destructive' : ''}
                      />
                      {errors['contact.phone'] && (
                        <p className="text-sm text-destructive mt-1">{errors['contact.phone']}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="shippingAddress">Address</Label>
                      <Input
                        id="shippingAddress"
                        value={formData.shipping.address}
                        onChange={(e) => handleInputChange('shipping', 'address', e.target.value)}
                        className={errors['shipping.address'] ? 'border-destructive' : ''}
                      />
                      {errors['shipping.address'] && (
                        <p className="text-sm text-destructive mt-1">{errors['shipping.address']}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="shippingCity">City</Label>
                        <Input
                          id="shippingCity"
                          value={formData.shipping.city}
                          onChange={(e) => handleInputChange('shipping', 'city', e.target.value)}
                          className={errors['shipping.city'] ? 'border-destructive' : ''}
                        />
                        {errors['shipping.city'] && (
                          <p className="text-sm text-destructive mt-1">{errors['shipping.city']}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="shippingState">State</Label>
                        <Input
                          id="shippingState"
                          value={formData.shipping.state}
                          onChange={(e) => handleInputChange('shipping', 'state', e.target.value)}
                          className={errors['shipping.state'] ? 'border-destructive' : ''}
                        />
                        {errors['shipping.state'] && (
                          <p className="text-sm text-destructive mt-1">{errors['shipping.state']}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="shippingZip">ZIP Code</Label>
                      <Input
                        id="shippingZip"
                        value={formData.shipping.zip}
                        onChange={(e) => handleInputChange('shipping', 'zip', e.target.value)}
                        className={errors['shipping.zip'] ? 'border-destructive' : ''}
                      />
                      {errors['shipping.zip'] && (
                        <p className="text-sm text-destructive mt-1">{errors['shipping.zip']}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Billing Address */}
                <Card>
                  <CardHeader>
                    <CardTitle>Billing Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sameAsShipping"
                        checked={formData.billing.sameAsShipping}
                        onCheckedChange={(checked) => 
                          handleInputChange('billing', 'sameAsShipping', checked as boolean)
                        }
                      />
                      <Label htmlFor="sameAsShipping">Same as shipping address</Label>
                    </div>

                    {!formData.billing.sameAsShipping && (
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="billingAddress">Address</Label>
                          <Input
                            id="billingAddress"
                            value={formData.billing.address}
                            onChange={(e) => handleInputChange('billing', 'address', e.target.value)}
                            className={errors['billing.address'] ? 'border-destructive' : ''}
                          />
                          {errors['billing.address'] && (
                            <p className="text-sm text-destructive mt-1">{errors['billing.address']}</p>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="billingCity">City</Label>
                            <Input
                              id="billingCity"
                              value={formData.billing.city}
                              onChange={(e) => handleInputChange('billing', 'city', e.target.value)}
                              className={errors['billing.city'] ? 'border-destructive' : ''}
                            />
                            {errors['billing.city'] && (
                              <p className="text-sm text-destructive mt-1">{errors['billing.city']}</p>
                            )}
                          </div>
                          <div>
                            <Label htmlFor="billingState">State</Label>
                            <Input
                              id="billingState"
                              value={formData.billing.state}
                              onChange={(e) => handleInputChange('billing', 'state', e.target.value)}
                              className={errors['billing.state'] ? 'border-destructive' : ''}
                            />
                            {errors['billing.state'] && (
                              <p className="text-sm text-destructive mt-1">{errors['billing.state']}</p>
                            )}
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="billingZip">ZIP Code</Label>
                          <Input
                            id="billingZip"
                            value={formData.billing.zip}
                            onChange={(e) => handleInputChange('billing', 'zip', e.target.value)}
                            className={errors['billing.zip'] ? 'border-destructive' : ''}
                          />
                          {errors['billing.zip'] && (
                            <p className="text-sm text-destructive mt-1">{errors['billing.zip']}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Payment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Banknote className="h-5 w-5" />
                      Payment Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Interac Logo Section */}
                    <div className="flex items-center justify-center p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                      <img
                        src="https://upload.wikimedia.org/wikipedia/en/0/05/Interac_e-Transfer_logo.png"
                        alt="Interac e-Transfer"
                        className="h-12 object-contain"
                      />
                    </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-semibold text-yellow-800 mb-2">Payment Instructions:</h4>
                      <div className="text-sm text-yellow-700 space-y-1">
                        <p>• After placing your order, you will receive e-transfer instructions</p>
                        <p>• Send payment via Interac e-Transfer to complete your purchase</p>
                        <p>• Your order will be processed once payment is received</p>
                      </div>
                    </div>

                    {/* Terms Acceptance */}
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="acceptedTerms"
                        checked={formData.payment.acceptedTerms}
                        onCheckedChange={(checked) => 
                          handleInputChange('payment', 'acceptedTerms', checked as boolean)
                        }
                        className={errors['payment.acceptedTerms'] ? 'border-destructive' : ''}
                      />
                      <Label htmlFor="acceptedTerms" className="text-sm leading-5">
                        I understand that I will need to send an Interac e-Transfer to complete my order and agree to the payment terms.
                      </Label>
                    </div>
                    {errors['payment.acceptedTerms'] && (
                      <p className="text-sm text-destructive mt-1">{errors['payment.acceptedTerms']}</p>
                    )}
                    
                    <div className="flex items-center gap-2 pt-4 text-sm text-muted-foreground">
                      <Lock className="h-4 w-4" />
                      <span>Secure Canadian payment method</span>
                    </div>
                  </CardContent>
                </Card>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing Order...
                    </>
                  ) : (
                    <>
                      <Banknote className="mr-2 h-4 w-4" />
                      Place Order - {formatCurrency(totals.total)}
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-2">{item.title}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.qty}</p>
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
                      <span>{formatCurrency(totals.subtotal)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>{formatCurrency(totals.shipping)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>{formatCurrency(totals.tax)}</span>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>{formatCurrency(totals.total)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
