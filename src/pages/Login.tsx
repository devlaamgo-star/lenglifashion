import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [widgetId, setWidgetId] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationProps, setNotificationProps] = useState({
    type: "error" as "success" | "error" | "info",
    title: "",
    message: "",
    submessage: ""
  });

  // Fake HTTP POST request
  const fakeLoginRequest = async (email: string, password: string, captchaToken: string) => {
    // Simulate network request
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        captcha_token: captchaToken
      })
    }).catch(() => {
      // Simulate different responses based on email domain
      const isVerified = email.includes('@verified.com');
      const isValidCredentials = email.includes('@valid.com');
      
      if (!isValidCredentials && !isVerified) {
        throw new Error('INVALID_CREDENTIALS');
      } else if (!isVerified) {
        throw new Error('EMAIL_NOT_VERIFIED');
      }
      
      return { ok: true, data: { message: 'Login successful' } };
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
        submessage: "This helps us protect your account from automated attacks."
      });
      setShowNotification(true);
      return;
    }

    setIsLoading(true);
    
    try {
      // Wait 3 seconds as requested
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Make fake login request
      await fakeLoginRequest(email, password, captchaToken);
      
      // Success - this won't show in demo since we always throw errors
      setNotificationProps({
        type: "success",
        title: "Welcome Back!",
        message: "You have been successfully signed in to your account.",
        submessage: "Redirecting you to your dashboard..."
      });
      setShowNotification(true);
      
    } catch (error: any) {
      // Reset captcha
      if (window.turnstile && widgetId) {
        window.turnstile.reset(widgetId);
      }
      setCaptchaToken("");
      
      // Always show the same error message for security
      setNotificationProps({
        type: "error",
        title: "Sign In Failed",
        message: "Error: Password or email incorrect, or your account is not activated.",
        submessage: "Please check your credentials and account status. If you need assistance, contact our support team."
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
              <CardTitle className="text-2xl font-script text-primary">Welcome Back</CardTitle>
              <CardDescription>
                Sign in to your account to continue shopping
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                <div className="flex items-center justify-between text-sm">
                  <Link 
                    to="/reset-password" 
                    className="text-primary hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>

                {/* Cloudflare Turnstile Captcha */}
                <div className="space-y-2">
                  <Label>Security Verification</Label>
                  <div id="captcha-container" className="flex justify-center"></div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading || !captchaToken}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>

                <div className="text-center text-sm">
                  <span className="text-muted-foreground">Don't have an account? </span>
                  <Link to="/register" className="text-primary hover:underline font-medium">
                    Sign up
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
        timerSeconds={5}
        onTimerComplete={() => setShowNotification(false)}
      />
    </div>
  );
};

export default Login;
