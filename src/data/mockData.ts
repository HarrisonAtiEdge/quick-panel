
import { Product, Order } from '@/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    price: 299.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 15,
    featured: true
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with heart rate monitoring and GPS capabilities.',
    price: 199.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 8,
    featured: true
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt in various colors.',
    price: 29.99,
    image: '/placeholder.svg',
    category: 'Clothing',
    stock: 25,
    featured: false
  },
  {
    id: '4',
    name: 'Professional Coffee Maker',
    description: 'Brew the perfect cup with this professional-grade coffee maker.',
    price: 149.99,
    image: '/placeholder.svg',
    category: 'Home & Kitchen',
    stock: 12,
    featured: true
  },
  {
    id: '5',
    name: 'Ergonomic Office Chair',
    description: 'Comfortable ergonomic office chair with lumbar support and adjustable height.',
    price: 349.99,
    image: '/placeholder.svg',
    category: 'Furniture',
    stock: 6,
    featured: false
  },
  {
    id: '6',
    name: 'Portable Power Bank',
    description: 'High-capacity portable charger for all your devices on the go.',
    price: 49.99,
    image: '/placeholder.svg',
    category: 'Electronics',
    stock: 20,
    featured: false
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    items: [
      { product: mockProducts[0], quantity: 1 },
      { product: mockProducts[1], quantity: 1 }
    ],
    total: 499.98,
    status: 'processing',
    customerEmail: 'customer@example.com',
    createdAt: new Date('2024-05-20')
  },
  {
    id: 'ORD-002',
    items: [
      { product: mockProducts[2], quantity: 2 }
    ],
    total: 59.98,
    status: 'shipped',
    customerEmail: 'another@example.com',
    createdAt: new Date('2024-05-19')
  }
];

export const categories = ['All', 'Electronics', 'Clothing', 'Home & Kitchen', 'Furniture'];
