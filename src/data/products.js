const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    variants: ['Black', 'White'],
    inStock: true,
    description: 'High-quality wireless headphones with noise cancellation.',
    thumbnails: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80',
    ],
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    variants: ['Silver', 'Gold'],
    inStock: false,
    description: 'Track your fitness and notifications with this smart watch.',
    thumbnails: [
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    ],
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 59.99,
    image:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=400&q=80',
    variants: ['Blue', 'Red'],
    inStock: true,
    description: 'Portable Bluetooth speaker with deep bass.',
    thumbnails: [
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80',
    ],
  },
  {
    id: 4,
    name: 'DSLR Camera',
    price: 499.99,
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80',
    variants: ['18-55mm', '55-200mm'],
    inStock: true,
    description: 'Capture stunning photos with this DSLR camera.',
    thumbnails: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80',
    ],
  },
  {
    id: 5,
    name: 'Gaming Mouse',
    price: 39.99,
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    variants: ['Wired', 'Wireless'],
    inStock: false,
    description: 'Ergonomic gaming mouse with customizable buttons.',
    thumbnails: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80',
    ],
  },
  {
    id: 6,
    name: 'Laptop Stand',
    price: 29.99,
    image:
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    variants: ['Aluminum', 'Plastic'],
    inStock: true,
    description: 'Adjustable laptop stand for better ergonomics.',
    thumbnails: [
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    ],
  },
];

export default products;
