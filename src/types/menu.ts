export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'hot-drinks' | 'cold-drinks' | 'snacks';
  image?: string;
  popular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  items: CartItem[];
  deliveryType: 'pickup' | 'delivery';
  timeSlot?: string;
  address?: string;
  total: number;
}

export interface LastOrder {
  items: CartItem[];
  date: string;
  total: number;
}
