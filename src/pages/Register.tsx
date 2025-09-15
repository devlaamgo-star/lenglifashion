import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotificationModal from "@/components/ui/notification-modal";
import { Eye, EyeOff, Loader2 } from "lucide-react";

declare global {
  interface Window {
    turnstile: {
      render: (selector: string, options: any) => void;
      getResponse: (widgetId?: string) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [widgetId, setWidgetId] = useState<string | null>(null);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationProps, setNotificationProps] = useState({
    type: "success" as "success" | "error" | "info",
    title: "",
    message: "",
    submessage: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Fake HTTP POST request
  const fakeRegisterRequest = async (formData: any, captchaToken: string, subscribeNewsletter: boolean) => {
    // Simulate network request
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        captcha_token: captchaToken,
        subscribe_newsletter: subscribeNewsletter
      })
    }).catch(() => {
      // Simulate successful registration (always succeeds for demo)
      return { ok: true, data: { message: 'Registration successful' } };
    });

    return response;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!captchaToken) {
      setNotificationProps({
        type: "error",
        title: "Verification Required",
        message: "Please complete the captcha verification to continue.",
        submessage: "This helps us protect against automated registrations."
      });
      setShowNotification(true);
      return;
    }

    if (!acceptTerms) {
      setNotificationProps({
        type: "error",
        title: "Terms Acceptance Required",
        message: "Please accept the Terms & Conditions and Privacy Policy to continue.",
        submessage: "These agreements are required to create your account."
      });
      setShowNotification(true);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setNotificationProps({
        type: "error",
        title: "Password Mismatch",
        message: "The passwords you entered do not match.",
        submessage: "Please make sure both password fields contain the same password."
      });
      setShowNotification(true);
      return;
    }

    if (formData.password.length < 8) {
      setNotificationProps({
        type: "error",
        title: "Password Too Short",
        message: "Your password must be at least 8 characters long.",
        submessage: "Please choose a stronger password for better security."
      });
      setShowNotification(true);
      return;
    }

    setIsLoading(true);
    
    try {
      // Wait 5 seconds as requested
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Make fake registration request
      await fakeRegisterRequest(formData, captchaToken, subscribeNewsletter);
      
      // Show success notification
      setNotificationProps({
        type: "success",
        title: "Welcome to Stitch & Stone!",
        message: "Your account has been created successfully. Please check your inbox to verify your email address.",
        submessage: "If you don't receive the verification email within a few minutes, please check your spam folder or contact our support team for assistance."
      });
      setShowNotification(true);
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: ""
      });
      setAcceptTerms(false);
      setSubscribeNewsletter(false);
      
    } catch (error: any) {
      // Reset captcha
      if (window.turnstile && widgetId) {
        window.turnstile.reset(widgetId);
      }
      setCaptchaToken("");
      
      setNotificationProps({
        type: "error",
        title: "Registration Failed",
        message: "We encountered an error while creating your account.",
        submessage: "Please try again in a few moments. If the problem persists, contact our support team."
      });
      setShowNotification(true);
    } finally {
      setIsLoading(false);
    }
  };

  const initializeCaptcha = () => {
    if (window.turnstile && document.getElementById('captcha-container')) {
      const id = window.turnstile.render('#captcha-container', {
        sitekey: '1x00000000000000000000AA', // Test site key that always passes
        callback: (token: string) => {
          setCaptchaToken(token);
        },
        'error-callback': () => {
          setCaptchaToken("");
        },
        'expired-callback': () => {
          setCaptchaToken("");
        },
        theme: 'light',
        size: 'normal'
      });
      if (typeof id === 'string') {
        setWidgetId(id);
      }
    }
  };

  // Load Cloudflare Turnstile script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      // Wait a bit for the script to be ready
      setTimeout(initializeCaptcha, 100);
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container-custom py-16">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-script text-primary">Create Account</CardTitle>
              <CardDescription>
                Join Stitch & Stone and discover your perfect style
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password (min. 8 characters)"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Newsletter Subscription */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    checked={subscribeNewsletter}
                    onCheckedChange={(checked) => setSubscribeNewsletter(checked as boolean)}
                  />
                  <Label htmlFor="newsletter" className="text-sm">
                    Subscribe to our newsletter for exclusive offers and style updates
                  </Label>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                    required
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the{" "}
                    <Link to="/terms" className="text-primary hover:underline">
                      Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>
                  </Label>
                </div>

                {/* Cloudflare Turnstile Captcha */}
                <div className="space-y-2">
                  <Label>Security Verification</Label>
                  <div id="captcha-container" className="flex justify-center"></div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading || !captchaToken || !acceptTerms}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </Button>

                <div className="text-center text-sm">
                  <span className="text-muted-foreground">Already have an account? </span>
                  <Link to="/login" className="text-primary hover:underline font-medium">
                    Sign in
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
      
      {/* Notification Modal */}
      <NotificationModal
        isOpen={showNotification}
        onClose={() => setShowNotification(false)}
        type={notificationProps.type}
        title={notificationProps.title}
        message={notificationProps.message}
        submessage={notificationProps.submessage}
        showTimer={true}
        timerSeconds={6}
        onTimerComplete={() => setShowNotification(false)}
      />
    </div>
  );
};

export default Register;
