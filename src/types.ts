export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in PKR / Rs.
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  isTrending?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}
