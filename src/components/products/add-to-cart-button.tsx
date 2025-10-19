'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Product } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: 'Added to Cart!',
      description: `${product.name} has been added to your cart.`,
    });
    // In a real app, you would add the product to a shopping cart state here.
    console.log(`Product added:`, product);
  };

  return (
    <Button
      size="lg"
      className="w-full font-headline text-lg mt-4"
      onClick={handleAddToCart}
    >
      <ShoppingCart className="mr-2 h-5 w-5" />
      Add to Cart
    </Button>
  );
}
