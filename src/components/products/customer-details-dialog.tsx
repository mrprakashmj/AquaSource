'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Order, OrderItem, Product } from '@/lib/types';
import allPlaceholderImages from "@/lib/placeholder-images.json";
const { placeholderImages } = allPlaceholderImages;


const customerDetailsSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  address: z.string().min(10, 'Please enter a valid address.'),
  phone: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number.'),
});

type CustomerDetailsFormValues = z.infer<typeof customerDetailsSchema>;

interface CustomerDetailsDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
}

export function CustomerDetailsDialog({ isOpen, onOpenChange, product }: CustomerDetailsDialogProps) {
  const { user } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CustomerDetailsFormValues>({
    resolver: zodResolver(customerDetailsSchema),
    defaultValues: {
        name: '',
        address: '',
        phone: '',
    }
  });

  const onSubmit = async (data: CustomerDetailsFormValues) => {
    if (!user) {
      toast({ variant: 'destructive', title: 'You must be logged in.' });
      return;
    }
    
    setIsSubmitting(true);

    try {
        const productImage = placeholderImages.find(p => p.id === product.imageId);

        const newOrderItem: OrderItem = {
            id: `item-${Date.now()}`,
            mineralWaterId: product.id,
            productName: product.name,
            imageUrl: productImage?.imageUrl || '',
            quantity: 1,
            price: product.price,
        };

        const newOrder: Order = {
          id: `order-${Date.now()}`,
          userId: user.uid,
          orderDate: new Date().toISOString(), // Using ISO string for cross-browser compatibility
          totalAmount: product.price,
          items: [newOrderItem],
          customerDetails: data,
        };

        // Get existing orders from local storage, or initialize an empty array
        const existingOrders: Order[] = JSON.parse(localStorage.getItem('userOrders') || '[]');
        
        // Add the new order
        existingOrders.push(newOrder);

        // Save back to local storage
        localStorage.setItem('userOrders', JSON.stringify(existingOrders));

        toast({
            title: 'Order Placed!',
            description: `Your order for ${product.name} has been placed.`,
        });

        // Set a flag to show feedback modal on next page load
        localStorage.setItem('aquasource_delivery_feedback_due', 'true');
        localStorage.removeItem('aquasource_delivery_feedback_given');


        onOpenChange(false);
        router.push('/dashboard/orders');

    } catch (error) {
        console.error("Failed to save order to local storage", error);
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'Could not save the order to your device.',
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className='font-headline'>Shipping Details</DialogTitle>
          <DialogDescription>Please provide your shipping details to complete the order.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Shipping Address</FormLabel>
                  <FormControl>
                    <Input placeholder="123 Main St, Anytown, USA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="9876543210" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className='mt-4'>
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Place Order
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
