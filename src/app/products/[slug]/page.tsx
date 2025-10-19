import { products } from "@/lib/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronRight, Droplet, ShoppingCart, Leaf, Zap, Shield, Bone, Brain } from "lucide-react";
import ProductReviews from "@/components/products/product-reviews";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import DeliverySlotPicker from "@/components/products/delivery-slot-picker";
import AddToCartButton from "@/components/products/add-to-cart-button";
import type { LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
    Bone,
    Zap,
    Shield,
    Leaf,
    Droplets,
    Brain
};

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const productImage = placeholderImages.find(p => p.id === product.imageId);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div>
          {productImage && (
            <div className="aspect-square relative rounded-lg overflow-hidden border bg-card">
              <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                data-ai-hint={productImage.imageHint}
              />
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">{product.name}</h1>
          <div className="flex items-center gap-4">
            <p className="text-2xl font-bold text-primary">₹{product.price.toFixed(2)}</p>
            <Badge variant="secondary" className="text-md">Source: {product.source}</Badge>
          </div>
          <p className="text-lg text-muted-foreground">{product.description}</p>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><Droplet className="w-5 h-5" /> Mineral Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {product.minerals.map(mineral => {
                  const IconComponent = iconMap[mineral.icon] || Droplet;
                  return (
                    <div key={mineral.name} className="flex items-center gap-2">
                        <IconComponent className="w-5 h-5 text-primary" />
                        <span>{mineral.name}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-muted-foreground mt-4">Total Dissolved Solids (TDS): {product.tds} mg/L</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Purchase Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <RadioGroup defaultValue="onetime">
                    <Label
                        htmlFor="onetime"
                        className="flex items-center justify-between p-4 border rounded-md cursor-pointer hover:bg-secondary/50 has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary"
                    >
                        <div>
                            <p className="font-bold">One-time Purchase</p>
                            <p className="text-muted-foreground">Buy a single case of {product.name}.</p>
                        </div>
                        <RadioGroupItem value="onetime" id="onetime" />
                    </Label>
                    <Label
                        htmlFor="subscribe"
                        className="flex items-center justify-between p-4 border rounded-md cursor-pointer hover:bg-secondary/50 has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary"
                    >
                        <div>
                            <div className="font-bold flex items-center gap-2">
                                Subscribe & Save 15%
                                <Badge className="bg-accent text-accent-foreground">Popular</Badge>
                            </div>
                            <p className="text-muted-foreground">Weekly, bi-weekly, or monthly delivery.</p>
                        </div>
                        <RadioGroupItem value="subscribe" id="subscribe" />
                    </Label>
                </RadioGroup>
                <AddToCartButton product={product} />
            </CardContent>
          </Card>

          <DeliverySlotPicker />

        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-16 md:mt-24">
        <ProductReviews productId={product.id} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return products.map((product) => ({
      slug: product.slug,
    }))
  }
