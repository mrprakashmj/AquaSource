'use client';

import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShoppingCart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { products } from '@/lib/products';
import allPlaceholderImages from "@/lib/placeholder-images.json";
import { CustomerDetailsDialog } from './customer-details-dialog';
import { Product } from '@/lib/types';

const { placeholderImages } = allPlaceholderImages;

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleBuyNow = () => {
    if (!user) {
        router.push('/login');
        return;
    }
    setIsDialogOpen(true);
  };

  return (
    <>
    <Button
      size="lg"
      className="w-full font-headline text-lg mt-4"
      onClick={handleBuyNow}
    >
      <ShoppingCart className="mr-2 h-5 w-5" />
      Buy Now
    </Button>
    <CustomerDetailsDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        product={product}
    />
    </>
  );
}
