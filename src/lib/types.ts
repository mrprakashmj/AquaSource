import type { LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  source: string;
  tds: number;
  minerals: { name: string; icon: LucideIcon }[];
  price: number;
  imageId: string;
  featured: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatarId: string;
  imageId?: string;
}

export type ImagePlaceholder = {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
};

export interface CustomerDetails {
    name: string;
    address: string;
    phone: string;
}

export interface Order {
    id: string;
    userId: string;
    orderDate: any; // Using `any` to accommodate server timestamp
    totalAmount: number;
    items: OrderItem[];
    customerDetails: CustomerDetails;
}
  
export interface OrderItem {
    id: string;
    mineralWaterId: string;
    productName: string;
    imageUrl: string;
    quantity: number;
    price: number;
}
