'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { products } from '@/lib/products';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { History, Star, Truck } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function DashboardSkeleton() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Skeleton className="h-12 w-1/2 mb-2" />
      <Skeleton className="h-6 w-1/4 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-1/3 mb-2" />
              <Skeleton className="h-5 w-1/4" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row items-center gap-6 p-4 border rounded-lg">
                <Skeleton className="w-[100px] h-[100px] rounded-md" />
                <div className="flex-grow text-center sm:text-left space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-5 w-1/2" />
                  <Skeleton className="h-6 w-1/4 mt-1" />
                </div>
                <Skeleton className="h-12 w-32" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <Skeleton className="h-7 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-7 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const lastOrder = products[0];
  const lastOrderImage = placeholderImages.find(
    (p) => p.id === lastOrder.imageId
  );

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-headline font-bold mb-2">My Dashboard</h1>
      <p className="text-muted-foreground mb-8">
        Welcome back, {user.email}!
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Quick Reorder
              </CardTitle>
              <CardDescription>Based on your last purchase</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row items-center gap-6 p-4 border rounded-lg">
                {lastOrderImage && (
                  <Image
                    src={lastOrderImage.imageUrl}
                    alt={lastOrder.name}
                    width={100}
                    height={100}
                    className="rounded-md object-cover"
                    data-ai-hint={lastOrderImage.imageHint}
                  />
                )}
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-xl font-bold font-headline">
                    {lastOrder.name}
                  </h3>
                  <p className="text-muted-foreground">{lastOrder.source}</p>
                  <p className="text-lg font-semibold mt-1">
                    ₹{lastOrder.price.toFixed(2)}
                  </p>
                </div>
                <Button
                  size="lg"
                  className="font-headline w-full sm:w-auto"
                >
                  Reorder Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <History className="w-5 h-5" />
                <span>Order History</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                View your past orders and track their status.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard/orders">View History</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Truck className="w-5 h-5" />
                <span>Manage Subscription</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Pause, skip, or cancel your subscription anytime.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="#">Go to Subscription</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
