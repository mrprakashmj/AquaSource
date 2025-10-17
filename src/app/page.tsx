import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Droplets, Leaf, Recycle } from "lucide-react";
import ProductCard from "@/components/products/product-card";
import { placeholderImages } from "@/lib/placeholder-images";

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);
  const heroImage = placeholderImages.find(p => p.id === "hero");

  return (
    <div className="space-y-16 md:space-y-24 lg:space-y-32">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
             />
        )}
        <div className="absolute inset-0 bg-primary/40" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold mb-4 drop-shadow-lg">
            Discover the Essence of Pure Hydration
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
            Sourced from the world&apos;s most pristine springs, delivered right to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="font-headline text-lg">
              <Link href="/products">Shop All Waters</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-headline text-lg">
              <Link href="/quiz">Find Your Perfect Water</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
          Featured Selections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Water Finder Quiz Section */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
              Not Sure Where to Start?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Take our interactive &quot;Water Finder&quot; quiz. Let our AI-powered water sommelier guide you to the perfect mineral water based on your unique lifestyle, health goals, and taste preferences.
            </p>
            <Button asChild size="lg" className="font-headline text-lg bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/quiz">Take the Quiz</Link>
            </Button>
          </div>
          <div className="md:w-1/2 flex justify-center">
              <Droplets className="w-48 h-48 text-primary opacity-20" />
          </div>
        </div>
      </section>
      
      {/* Sustainability Section */}
      <section className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
          Committed to a Greener Planet
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
          We believe in purity, not just in our water, but in our practices. Our commitment to sustainability is at the core of everything we do.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Sustainably Sourced</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Our waters are sourced with deep respect for their natural ecosystems, ensuring minimal environmental impact.</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Recycle className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Recyclable Materials</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">We use 100% recyclable glass bottles and packaging to reduce waste and promote a circular economy.</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Carbon Neutral</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">We offset our carbon footprint through certified programs, making every delivery a step towards a healthier planet.</p>
            </CardContent>
          </Card>
        </div>
        <Button asChild variant="outline" size="lg" className="mt-12 font-headline">
          <Link href="/sustainability">Learn More</Link>
        </Button>
      </section>
    </div>
  );
}
