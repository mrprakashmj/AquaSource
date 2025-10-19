'use client';

import { createOrder } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShoppingCart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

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
        const result = await createOrder({ userId: user.uid, productId });
        if (result.success) {
            toast({
                title: 'Order Placed!',
                description: `Your order for ${productName} has been placed.`,
            });
            router.push('/dashboard/orders');
        } else {
            throw new Error(result.message);
        }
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
