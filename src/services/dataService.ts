import { products as rawProducts } from '@/lib/products';
import { seedReviews as rawReviews } from '@/lib/reviews';

export interface Product {
  id: string;
  name: string;
  category: 'blazer' | 'sherwani' | 'suit' | 'indo-western';
  description: string;
  image: string;
  badge?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  verified?: boolean;
}

const products: Product[] = rawProducts;

const reviews: Review[] = rawReviews;

export const getProducts = (): Promise<Product[]> => Promise.resolve(products);
export const getProductById = (id: string): Promise<Product | undefined> =>
  Promise.resolve(products.find((p) => p.id === id));
export const getReviews = (): Promise<Review[]> => Promise.resolve(reviews);