export interface MenuItem {
  id: number;
  title: string;
  description: string;
  price?: string;
  image: string;
  category: 'pastry' | 'cake' | 'drink' | 'traditional';
}

export interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
}

export interface AIChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}