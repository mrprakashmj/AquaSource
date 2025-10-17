import { Badge } from "@/components/ui/badge";
import { placeholderImages } from "@/lib/placeholder-images";
import { CheckCircle, Leaf, Recycle, Wind } from "lucide-react";
import Image from "next/image";

export default function SustainabilityPage() {
    const sustainabilityImage = placeholderImages.find(p => p.id === 'sustainability-page');

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <Badge variant="secondary" className="mb-4 text-md font-headline">Our Promise</Badge>
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Purity in Practice</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
          We are deeply committed to protecting the pristine sources of our water and the planet we all share. Our sustainability efforts are woven into every aspect of our business.
        </p>
      </div>

      {sustainabilityImage && (
        <div className="relative h-96 w-full rounded-xl overflow-hidden mb-16">
            <Image 
                src={sustainabilityImage.imageUrl}
                alt={sustainabilityImage.description}
                fill
                className="object-cover"
                data-ai-hint={sustainabilityImage.imageHint}
            />
             <div className="absolute inset-0 bg-primary/20" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-lg">
        <div className="p-8 rounded-lg border bg-card space-y-4">
            <div className="flex items-center gap-4">
                <Leaf className="w-10 h-10 text-primary" />
                <h2 className="text-2xl font-headline font-bold">Ethical Sourcing</h2>
            </div>
            <p className="text-muted-foreground">
                We partner with sources that share our values, employing methods that protect the natural habitat and ensure the longevity of the spring. Water is never over-drawn, preserving the natural balance of the ecosystem.
            </p>
        </div>
        <div className="p-8 rounded-lg border bg-card space-y-4">
            <div className="flex items-center gap-4">
                <Recycle className="w-10 h-10 text-primary" />
                <h2 className="text-2xl font-headline font-bold">Sustainable Packaging</h2>
            </div>
            <p className="text-muted-foreground">
                Our commitment to the environment extends to our packaging. We exclusively use glass bottles, which are infinitely recyclable, and our shipping materials are made from 100% recycled and biodegradable content.
            </p>
        </div>
        <div className="p-8 rounded-lg border bg-card space-y-4">
            <div className="flex items-center gap-4">
                <Wind className="w-10 h-10 text-primary" />
                <h2 className="text-2xl font-headline font-bold">Carbon Neutrality</h2>
            </div>
            <p className="text-muted-foreground">
                We've measured our carbon footprint from source to doorstep and have offset 100% of our emissions by investing in certified renewable energy and reforestation projects around the world.
            </p>
        </div>
      </div>

       <div className="mt-16 text-center bg-secondary p-12 rounded-lg">
            <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4"/>
            <h2 className="text-3xl font-headline font-bold">Our Certifications</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
                We are proud to be certified by leading environmental organizations for our commitment to sustainability and ethical practices.
            </p>
            <div className="flex justify-center gap-8 mt-8 flex-wrap">
                <Badge className="text-md py-2 px-4">B Corp Certified</Badge>
                <Badge className="text-md py-2 px-4">1% for the Planet Member</Badge>
                <Badge className="text-md py-2 px-4">CarbonNeutral® Certified</Badge>
            </div>
       </div>
    </div>
  );
}
