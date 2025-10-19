'use client';

import { useCollection, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Package, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface OrderItem {
  id: string;
  productName: string;
  imageUrl: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  orderDate: Timestamp;
  totalAmount: number;
  items?: OrderItem[]; // This will be populated later
}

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

function OrderCard({ order }: { order: Order }) {
  const firestore = useFirestore();
  const orderItemsQuery = useMemoFirebase(() => {
    if (!order) return null;
    return collection(firestore, `users/${order.userId}/orders/${order.id}/order_items`);
  }, [firestore, order]);

  const { data: items, isLoading: itemsLoading } = useCollection<OrderItem>(orderItemsQuery);

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-start">
        <div>
          <CardTitle className="font-headline text-xl">Order #{order.id.slice(0, 7)}</CardTitle>
          <CardDescription>
            {order.orderDate ? new Date(order.orderDate.seconds * 1000).toLocaleDateString() : 'Date not available'}
          </CardDescription>
        </div>
        <p className="text-xl font-bold">₹{order.totalAmount.toFixed(2)}</p>
      </CardHeader>
      <CardContent>
        {itemsLoading && <p>Loading items...</p>}
        <div className="space-y-4">
        {items?.map(item => (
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
  const firestore = useFirestore();
  const router = useRouter();

  const ordersQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/orders`),
      orderBy('orderDate', 'desc')
    );
  }, [firestore, user]);

  const { data: orders, isLoading: isOrdersLoading, error } = useCollection<Order>(ordersQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const isLoading = isUserLoading || isOrdersLoading;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-headline font-bold mb-8">My Orders</h1>
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {error.message || "Failed to load orders."}
          </AlertDescription>
        </Alert>
      )}
      <div className="space-y-6">
        {isLoading && (
            <>
                <OrderSkeleton />
                <OrderSkeleton />
            </>
        )}
        {!isLoading && orders && orders.length > 0 && orders.map(order => (
          <OrderCard key={order.id} order={{ ...order, userId: user?.uid }} />
        ))}

        {!isLoading && (!orders || orders.length === 0) && (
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
