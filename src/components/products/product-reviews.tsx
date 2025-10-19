"use client";
import { reviews } from "@/lib/products";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { placeholderImages } from "@/lib/placeholder-images";
import { Star, Upload, Award } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Textarea } from "../ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ProductReviewsProps {
  productId: string;
}

const StarRating = ({ rating, setRating, className }: { rating: number, setRating?: (rating: number) => void, className?: string }) => (
  <div className={cn("flex gap-0.5", className)}>
    {[1, 2, 3, 4, 5].map((star) => (
      <button 
        key={star} 
        onClick={setRating ? () => setRating(star) : undefined} 
        aria-label={`Rate ${star} stars`}
        disabled={!setRating}
        className={cn(!setRating && "cursor-default")}
      >
        <Star
          className={cn(
            "w-5 h-5 transition-colors",
            star <= rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/30",
            !!setRating && "cursor-pointer hover:text-yellow-300"
          )}
        />
      </button>
    ))}
  </div>
);

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const productReviews = reviews.filter((r) => r.productId === productId);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const { toast } = useToast();

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if(newRating === 0 || newComment.trim() === "") {
        toast({
            variant: "destructive",
            title: "Incomplete Review",
            description: "Please provide a rating and a comment.",
        });
        return;
    }
    // In a real app, you'd send this to your backend
    console.log({
      productId,
      rating: newRating,
      comment: newComment,
    });

    toast({
        title: "Review Submitted!",
        description: "Thank you for your feedback.",
    });

    // Reset form
    setNewRating(0);
    setNewComment("");
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-8">Customer Reviews</h2>
        <div className="space-y-8">
          {productReviews.map((review) => {
            const avatar = placeholderImages.find((p) => p.id === review.avatarId);
            const reviewImage = review.imageId ? placeholderImages.find((p) => p.id === review.imageId) : null;
            return (
              <Card key={review.id} className="bg-background">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Avatar>
                      {avatar && <AvatarImage src={avatar.imageUrl} alt={review.author} data-ai-hint={avatar.imageHint} />}
                      <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{review.author}</p>
                          <p className="text-sm text-muted-foreground">{review.date}</p>
                        </div>
                        <StarRating rating={review.rating} />
                      </div>
                      <p className="mt-4 text-muted-foreground">{review.comment}</p>
                      {reviewImage && (
                        <div className="mt-4 relative aspect-video max-w-sm rounded-lg overflow-hidden">
                           <Image src={reviewImage.imageUrl} alt="User review photo" fill className="object-cover" data-ai-hint={reviewImage.imageHint} />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      
      <Card>
        <form onSubmit={handleSubmitReview}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Leave a Review</CardTitle>
            <CardDescription>Share your thoughts with other customers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="font-medium mb-2 block">Your Rating</label>
              <StarRating rating={newRating} setRating={setNewRating} />
            </div>
            <div>
              <label htmlFor="review-comment" className="font-medium mb-2 block">Your Review</label>
              <Textarea 
                id="review-comment" 
                placeholder="What did you like or dislike?"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <Button variant="outline" type="button">
                <Upload className="w-4 h-4 mr-2" />
                Upload Photo
              </Button>
              <Button type="submit" className="w-full sm:w-auto">Submit Review</Button>
            </div>
            <div className="text-center pt-4">
                  <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                      <Award className="w-4 h-4 text-accent"/>
                      Submit a helpful review and get a 10% discount on your next order!
                  </p>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}
