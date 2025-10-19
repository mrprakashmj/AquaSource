'use client';

import { useUser } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, ShoppingCart, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Order, OrderItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

function OrderSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <Skeleton className="h-24 w-24 rounded-md" />
                    <div className="space-y-2 flex-grow">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function OrderCard({ order, onDelete }: { order: Order, onDelete: (orderId: string) => void }) {
  const items = order.items || [];
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-start">
        <div>
          <CardTitle className="font-headline text-xl">Order #{order.id.slice(0, 7)}</CardTitle>
          <CardDescription>
            {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : 'Date not available'}
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
            <p className="text-xl font-bold">₹{order.totalAmount.toFixed(2)}</p>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => onDelete(order.id)}>
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete order</span>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-4 p-2 rounded-md border">
            <Image
              src={item.imageUrl || '/placeholder.svg'}
              alt={item.productName}
              width={80}
              height={80}
              className="rounded-md object-cover bg-muted"
            />
            <div className="flex-grow">
              <p className="font-bold">{item.productName}</p>
              <p className="text-sm text-muted-foreground">
                {item.quantity} x ₹{item.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function OrdersPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
        try {
            const localOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            const userOrders = localOrders.filter((order: Order) => order.userId === user.uid);
            setOrders(userOrders.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()));
        } catch (e) {
            setError("Failed to load orders from your device.");
        } finally {
            setIsLoading(false);
        }
    }
  }, [user, isUserLoading, router]);

  const handleDeleteOrder = (orderId: string) => {
    try {
        const updatedOrders = orders.filter(order => order.id !== orderId);
        setOrders(updatedOrders);
        
        const allOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const remainingOrders = allOrders.filter((order: Order) => order.id !== orderId);
        localStorage.setItem('userOrders', JSON.stringify(remainingOrders));
        
        toast({
            title: "Order Deleted",
            description: "The order has been removed from your history.",
        });

    } catch (e) {
        setError("Failed to delete the order.");
    }
  };

  const pageIsLoading = isUserLoading || isLoading;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-headline font-bold mb-8">My Orders</h1>
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
      )}
      <div className="space-y-6">
        {pageIsLoading && (
            <>
                <OrderSkeleton />
                <OrderSkeleton />
            </>
        )}
        {!pageIsLoading && orders && orders.length > 0 && orders.map(order => (
          <OrderCard key={order.id} order={order} onDelete={handleDeleteOrder} />
        ))}

        {!pageIsLoading && (!orders || orders.length === 0) && (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium">No Orders Yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    You haven&apos;t placed any orders yet.
                </p>
            </div>
        )}
      </div>
    </div>
  );
}
