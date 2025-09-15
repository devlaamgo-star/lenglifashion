import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotificationModal from "@/components/ui/notification-modal";
import { ArrowLeft, Loader2, CheckCircle, Mail } from "lucide-react";

declare global {
  interface Window {
    turnstile: {
      render: (selector: string, options: any) => void;
      getResponse: (widgetId?: string) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const ResetPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [widgetId, setWidgetId] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationProps, setNotificationProps] = useState({
    type: "info" as "success" | "error" | "info",
    title: "",
    message: "",
    submessage: ""
  });

  // Fake HTTP POST request
  const fakeResetRequest = async (email: string, captchaToken: string) => {
    // Simulate network request
    const response = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        captcha_token: captchaToken
      })
    }).catch(() => {
      // Simulate successful reset request (always succeeds for demo)
      return { ok: true, data: { message: 'Reset email sent' } };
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
        submessage: "This security step helps protect against automated password reset attempts."
      });
      setShowNotification(true);
      return;
    }

    setIsLoading(true);
    
    try {
      // Wait 10 seconds as requested
      await new Promise(resolve => setTimeout(resolve, 10000));
      
      // Make fake reset request
      await fakeResetRequest(email, captchaToken);
      
      // Show success notification with timer
      setNotificationProps({
        type: "info",
        title: "Password Reset Sent!",
        message: `We've sent a password reset link to ${email}. Please check your inbox and follow the instructions to reset your password.`,
        submessage: "If you don't receive the email within a few minutes, please check your spam folder or contact our support team for assistance."
      });
      setShowNotification(true);
      
      // Mark as submitted to show success state
      setIsSubmitted(true);
      
    } catch (error: any) {
      // Reset captcha
      if (window.turnstile && widgetId) {
        window.turnstile.reset(widgetId);
      }
      setCaptchaToken("");
      
      setNotificationProps({
        type: "error",
        title: "Reset Request Failed",
        message: "We encountered an error while processing your password reset request.",
        submessage: "Please try again in a few moments. If the problem persists, contact our support team for assistance."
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
              {!isSubmitted ? (
                <>
                  <CardTitle className="text-2xl font-script text-primary">Reset Password</CardTitle>
                  <CardDescription>
                    Enter your email address and we'll send you a link to reset your password
                  </CardDescription>
                </>
              ) : (
                <>
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle className="text-2xl font-script text-primary">Check Your Email</CardTitle>
                  <CardDescription>
                    We've sent a password reset link to your email address
                  </CardDescription>
                </>
              )}
            </CardHeader>
            <CardContent>
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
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
                        Sending Reset Link...
                      </>
                    ) : (
                      <>
                        <Mail className="mr-2 h-4 w-4" />
                        Send Reset Link
                      </>
                    )}
                  </Button>

                  <div className="text-center">
                    <Link 
                      to="/login" 
                      className="inline-flex items-center text-sm text-primary hover:underline"
                    >
                      <ArrowLeft className="mr-1 h-4 w-4" />
                      Back to Sign In
                    </Link>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 text-center">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      If an account with the email address <strong>{email}</strong> exists, 
                      you will receive a password reset link shortly.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Please check your spam folder if you don't see the email in your inbox.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Button asChild className="w-full">
                      <Link to="/login">
                        Return to Sign In
                      </Link>
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => {
                        setIsSubmitted(false);
                        setEmail("");
                        setCaptchaToken("");
                        if (window.turnstile) {
                          window.turnstile.reset();
                        }
                      }}
                    >
                      Send Another Reset Link
                    </Button>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <p>Didn't receive an email?</p>
                    <p>
                      <Link to="/contact" className="text-primary hover:underline">
                        Contact our support team
                      </Link>
                    </p>
                  </div>
                </div>
              )}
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
        timerSeconds={8}
        onTimerComplete={() => setShowNotification(false)}
      />
    </div>
  );
};

export default ResetPassword;
