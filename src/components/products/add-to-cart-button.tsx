'use client';

import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShoppingCart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { products } from '@/lib/products';
import allPlaceholderImages from "@/lib/placeholder-images.json";
const { placeholderImages } = allPlaceholderImages;

interface AddToCartButtonProps {
  productId: string;
  productName: string;
}

export default function AddToCartButton({ productId, productName }: AddToCartButtonProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
        router.push('/login');
        return;
    }

    setIsLoading(true);
    
    try {
      const product = products.find(p => p.id === productId);
      if (!product) {
        throw new Error("Product not found.");
      }
      const productImage = placeholderImages.find(p => p.id === product.imageId);

      const newOrderItem = {
        id: `item-${Date.now()}`,
        mineralWaterId: product.id,
        productName: product.name,
        imageUrl: productImage?.imageUrl || '',
        quantity: 1,
        price: product.price,
      };

      const newOrder = {
        id: `order-${Date.now()}`,
        userId: user.uid,
        orderDate: new Date().toISOString(),
        totalAmount: product.price,
        items: [newOrderItem],
      };

      // Get existing orders from local storage
      const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
      
      // Add the new order
      const updatedOrders = [newOrder, ...existingOrders];

      // Save back to local storage
      localStorage.setItem('userOrders', JSON.stringify(updatedOrders));

      toast({
          title: 'Order Placed!',
          description: `Your order for ${productName} has been placed.`,
      });
      router.push('/dashboard/orders');

    } catch (error: any) {
        toast({
            variant: "destructive",
            title: 'Uh oh! Something went wrong.',
            description: error.message || "Could not place order.",
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Button
      size="lg"
      className="w-full font-headline text-lg mt-4"
      onClick={handleAddToCart}
      disabled={isLoading}
    >
      {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <ShoppingCart className="mr-2 h-5 w-5" />}
      {isLoading ? 'Placing Order...' : 'Buy Now'}
    </Button>
  );
}
