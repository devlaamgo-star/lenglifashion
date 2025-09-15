import React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Mail, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "success" | "error" | "info";
  title: string;
  message: string;
  submessage?: string;
  showTimer?: boolean;
  timerSeconds?: number;
  onTimerComplete?: () => void;
}

const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  type,
  title,
  message,
  submessage,
  showTimer = false,
  timerSeconds = 0,
  onTimerComplete
}) => {
  const [countdown, setCountdown] = React.useState(timerSeconds);

  React.useEffect(() => {
    if (isOpen && showTimer && timerSeconds > 0) {
      setCountdown(timerSeconds);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            if (onTimerComplete) {
              onTimerComplete();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isOpen, showTimer, timerSeconds, onTimerComplete]);

  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-16 w-16 text-green-500" />;
      case "error":
        return <AlertCircle className="h-16 w-16 text-red-500" />;
      case "info":
        return <Mail className="h-16 w-16 text-blue-500" />;
      default:
        return <Mail className="h-16 w-16 text-blue-500" />;
    }
  };

  const getBackgroundColor = () => {
    switch (type) {
      case "success":
        return "bg-green-50";
      case "error":
        return "bg-red-50";
      case "info":
        return "bg-blue-50";
      default:
        return "bg-blue-50";
    }
  };

  const getAccentColor = () => {
    switch (type) {
      case "success":
        return "border-green-200";
      case "error":
        return "border-red-200";
      case "info":
        return "border-blue-200";
      default:
        return "border-blue-200";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <div className={cn("rounded-lg p-6 text-center", getBackgroundColor(), getAccentColor(), "border-2")}>
          {/* Icon */}
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
            {getIcon()}
          </div>

          {/* Title */}
          <h3 className="mb-3 text-xl font-bold text-gray-900 font-script">
            {title}
          </h3>

          {/* Message */}
          <p className="mb-2 text-sm text-gray-700 leading-relaxed">
            {message}
          </p>

          {/* Submessage */}
          {submessage && (
            <p className="mb-4 text-xs text-gray-500 leading-relaxed">
              {submessage}
            </p>
          )}

          {/* Timer Display */}
          {showTimer && countdown > 0 && (
            <div className="mb-4 flex items-center justify-center space-x-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>Closing in {countdown} seconds...</span>
            </div>
          )}

          {/* Action Button */}
          <Button 
            onClick={onClose}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NotificationModal;
