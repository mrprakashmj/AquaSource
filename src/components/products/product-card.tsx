import { Product } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const productImage = placeholderImages.find(p => p.id === product.imageId);

  return (
    <Card className="overflow-hidden group transition-all hover:shadow-xl hover:-translate-y-1">
      <Link href={`/products/${product.slug}`} className="block">
        <CardHeader className="p-0">
          {productImage && (
            <div className="aspect-square relative">
              <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                data-ai-hint={productImage.imageHint}
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6 space-y-2">
          <CardTitle className="font-headline text-xl">{product.name}</CardTitle>
          <CardDescription>From {product.source}</CardDescription>
          <div className="flex justify-between items-center pt-2">
            <p className="text-xl font-bold text-primary">₹{product.price.toFixed(2)}</p>
            <div className="flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                View Details <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
