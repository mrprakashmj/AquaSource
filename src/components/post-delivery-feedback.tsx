"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

const FEEDBACK_KEY = "aquasource_delivery_feedback_due";
const FEEDBACK_GIVEN_KEY = "aquasource_delivery_feedback_given";

export default function PostDeliveryFeedback() {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    // This effect runs on the client-side
    const feedbackDue = localStorage.getItem(FEEDBACK_KEY);
    const feedbackGiven = localStorage.getItem(FEEDBACK_GIVEN_KEY);
    
    // To simulate, we'll assume a purchase was made if feedback is due.
    // In a real app, this would be tied to a user's order status.
    if (feedbackDue === 'true' && feedbackGiven !== 'true') {
      // Open the dialog after a short delay to not be too intrusive
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 5000); // 5 seconds after page load

      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = () => {
    // In a real app, you would submit this feedback to your backend.
    console.log(`Delivery feedback submitted with rating: ${rating}`);
    localStorage.setItem(FEEDBACK_GIVEN_KEY, 'true');
    localStorage.removeItem(FEEDBACK_KEY); // No longer due
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
            <div className="flex justify-center mb-4">
                <Truck className="w-12 h-12 text-primary"/>
            </div>
          <DialogTitle className="text-center font-headline text-2xl">How was your delivery?</DialogTitle>
          <DialogDescription className="text-center">
            Your feedback helps us improve our service. Please rate your recent delivery experience.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setRating(star)} aria-label={`Rate ${star} stars`}>
                        <Star className={cn(
                            "w-10 h-10 transition-colors",
                            star <= rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/50"
                        )} />
                    </button>
                ))}
            </div>
        </div>
        <DialogFooter>
          <Button type="button" onClick={() => setIsOpen(false)} variant="ghost">Maybe Later</Button>
          <Button type="submit" onClick={handleSubmit} disabled={rating === 0}>
            Submit Feedback
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
