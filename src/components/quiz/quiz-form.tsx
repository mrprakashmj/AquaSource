"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import { getQuizRecommendation } from "@/app/actions";
import type { WaterFinderQuizOutput } from "@/ai/flows/water-finder-quiz";
import { Loader2, Droplets, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";
import { products } from "@/lib/products";
import { Label } from "@/components/ui/label";

const quizSchema = z.object({
  lifestyle: z.string({ required_error: "Please select a lifestyle." }),
  healthGoals: z.string({ required_error: "Please select a health goal." }),
  tastePreferences: z.string({
    required_error: "Please select a taste preference.",
  }),
});

type QuizFormValues = z.infer<typeof quizSchema>;

const lifestyleOptions = [
  { value: "sedentary", label: "Mostly Relaxed", description: "Desk jobs, light daily activity" },
  { value: "active", label: "Active & On-the-Go", description: "Regular walks, hobbies, busy days" },
  { value: "athlete", label: "Professional Athlete", description: "Intense daily training" },
];

const healthGoalOptions = [
  { value: "hydration", label: "Improve Hydration", description: "General well-being" },
  { value: "minerals", label: "Increase Mineral Intake", description: "For bone and muscle health" },
  { value: "digestion", label: "Support Digestion", description: "Gentle on the stomach" },
];

const tasteOptions = [
  { value: "neutral", label: "Smooth & Neutral", description: "Clean and crisp" },
  { value: "mineral", label: "Rich & Full-bodied", description: "A distinct mineral taste" },
  { value: "light", label: "Light & Refreshing", description: "Subtle and easy-drinking" },
];

export default function QuizForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<WaterFinderQuizOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<QuizFormValues>({
    resolver: zodResolver(quizSchema),
  });

  async function onSubmit(data: QuizFormValues) {
    setIsLoading(true);
    setError(null);
    try {
      const recommendation = await getQuizRecommendation(data);
      setResult(recommendation);
    } catch (e) {
      setError("We couldn't get a recommendation at this time. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  const recommendedProduct = result ? products.find(p => p.name.toLowerCase() === result.recommendedWater.toLowerCase()) : null;

  return (
    <>
      <Card>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="p-8 space-y-10">
            <Form {...form}>
              <FormField
                control={form.control}
                name="lifestyle"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-xl font-headline">What&apos;s your daily activity level?</FormLabel>
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                        {lifestyleOptions.map(opt => (
                            <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0">
                                 <FormControl>
                                    <Label htmlFor={opt.value} className="flex flex-col p-4 border rounded-md cursor-pointer hover:bg-secondary/50 flex-grow has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary">
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold">{opt.label}</span>
                                            <RadioGroupItem value={opt.value} id={opt.value} />
                                        </div>
                                        <p className="text-sm text-muted-foreground">{opt.description}</p>
                                    </Label>
                                </FormControl>
                           </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="healthGoals"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-xl font-headline">What are your main health goals?</FormLabel>
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                        {healthGoalOptions.map(opt => (
                            <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0">
                                 <FormControl>
                                    <Label htmlFor={opt.value} className="flex flex-col p-4 border rounded-md cursor-pointer hover:bg-secondary/50 flex-grow has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary">
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold">{opt.label}</span>
                                            <RadioGroupItem value={opt.value} id={opt.value} />
                                        </div>
                                        <p className="text-sm text-muted-foreground">{opt.description}</p>
                                    </Label>
                                </FormControl>
                           </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="tastePreferences"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-xl font-headline">What taste do you prefer in water?</FormLabel>
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                        {tasteOptions.map(opt => (
                            <FormItem key={opt.value} className="flex items-center space-x-3 space-y-0">
                                 <FormControl>
                                    <Label htmlFor={opt.value} className="flex flex-col p-4 border rounded-md cursor-pointer hover:bg-secondary/50 flex-grow has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary">
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold">{opt.label}</span>
                                            <RadioGroupItem value={opt.value} id={opt.value} />
                                        </div>
                                        <p className="text-sm text-muted-foreground">{opt.description}</p>
                                    </Label>
                                </FormControl>
                           </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" size="lg" className="w-full font-headline text-lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Find My Water
                  </>
                )}
              </Button>
            </Form>
          </CardContent>
        </form>
      </Card>
      
      <Dialog open={!!result || !!error} onOpenChange={() => { setResult(null); setError(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-center flex items-center justify-center gap-2">
              <Droplets className="w-6 h-6 text-primary" />
              Your Recommended Water
            </DialogTitle>
          </DialogHeader>
          {result && (
            <div className="text-center py-4">
              <h3 className="text-3xl font-bold font-headline text-primary">{result.recommendedWater}</h3>
              <p className="text-muted-foreground mt-4">{result.reasoning}</p>
              {recommendedProduct && (
                <Button asChild size="lg" className="mt-6">
                    <Link href={`/products/${recommendedProduct.slug}`}>
                        View Product
                    </Link>
                </Button>
              )}
            </div>
          )}
          {error && (
             <div className="text-center py-4">
              <h3 className="text-xl font-bold text-destructive">Oops!</h3>
              <p className="text-muted-foreground mt-2">{error}</p>
              <Button onClick={() => setError(null)} className="mt-6">Try Again</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
