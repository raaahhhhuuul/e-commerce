export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  stock: number;
  brand: string;
}

export const categories = [
  'Electronics',
  'Clothing',
  'Home & Garden',
  'Sports',
  'Books',
  'Beauty'
];

export const products: Product[] = [
  // Electronics (25 products)
  { id: 'e1', name: 'iPhone 15 Pro', price: 999, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop', category: 'Electronics', description: 'Latest iPhone with advanced features', rating: 4.8, stock: 50, brand: 'Apple' },
  { id: 'e2', name: 'Samsung Galaxy S24', price: 899, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop', category: 'Electronics', description: 'Premium Android smartphone', rating: 4.7, stock: 45, brand: 'Samsung' },
  { id: 'e3', name: 'MacBook Air M3', price: 1299, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', category: 'Electronics', description: 'Lightweight laptop with M3 chip', rating: 4.9, stock: 30, brand: 'Apple' },
  { id: 'e4', name: 'Dell XPS 13', price: 1199, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Ultra-portable Windows laptop', rating: 4.6, stock: 25, brand: 'Dell' },
  { id: 'e5', name: 'iPad Pro 12.9"', price: 1099, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Professional tablet for creators', rating: 4.8, stock: 40, brand: 'Apple' },
  { id: 'e6', name: 'Sony WH-1000XM5', price: 399, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Noise-canceling headphones', rating: 4.7, stock: 60, brand: 'Sony' },
  { id: 'e7', name: 'AirPods Pro 2', price: 249, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Wireless earbuds with ANC', rating: 4.6, stock: 80, brand: 'Apple' },
  { id: 'e8', name: 'Nintendo Switch OLED', price: 349, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Portable gaming console', rating: 4.8, stock: 35, brand: 'Nintendo' },
  { id: 'e9', name: 'PlayStation 5', price: 499, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Next-gen gaming console', rating: 4.9, stock: 20, brand: 'Sony' },
  { id: 'e10', name: 'Xbox Series X', price: 499, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Powerful gaming console', rating: 4.8, stock: 22, brand: 'Microsoft' },
  { id: 'e11', name: 'Apple Watch Series 9', price: 399, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Advanced smartwatch', rating: 4.7, stock: 55, brand: 'Apple' },
  { id: 'e12', name: 'Samsung Galaxy Watch 6', price: 329, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Android smartwatch', rating: 4.5, stock: 45, brand: 'Samsung' },
  { id: 'e13', name: 'Canon EOS R6 Mark II', price: 2499, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Professional mirrorless camera', rating: 4.9, stock: 15, brand: 'Canon' },
  { id: 'e14', name: 'Sony A7 IV', price: 2298, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Full-frame mirrorless camera', rating: 4.8, stock: 18, brand: 'Sony' },
  { id: 'e15', name: 'LG OLED C3 55"', price: 1499, image: '/api/placeholder/300/300', category: 'Electronics', description: '4K OLED Smart TV', rating: 4.8, stock: 12, brand: 'LG' },
  { id: 'e16', name: 'Samsung QN90C 65"', price: 1799, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Neo QLED 4K TV', rating: 4.7, stock: 10, brand: 'Samsung' },
  { id: 'e17', name: 'Bose QuietComfort 45', price: 329, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Wireless noise-canceling headphones', rating: 4.6, stock: 40, brand: 'Bose' },
  { id: 'e18', name: 'Google Pixel 8 Pro', price: 999, image: '/api/placeholder/300/300', category: 'Electronics', description: 'AI-powered Android phone', rating: 4.6, stock: 35, brand: 'Google' },
  { id: 'e19', name: 'Microsoft Surface Pro 9', price: 1299, image: '/api/placeholder/300/300', category: 'Electronics', description: '2-in-1 tablet laptop', rating: 4.5, stock: 28, brand: 'Microsoft' },
  { id: 'e20', name: 'Fitbit Charge 6', price: 159, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Advanced fitness tracker', rating: 4.4, stock: 70, brand: 'Fitbit' },
  { id: 'e21', name: 'Kindle Oasis', price: 279, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Premium e-reader', rating: 4.5, stock: 50, brand: 'Amazon' },
  { id: 'e22', name: 'GoPro Hero 12', price: 399, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Action camera', rating: 4.7, stock: 30, brand: 'GoPro' },
  { id: 'e23', name: 'DJI Mini 4 Pro', price: 759, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Compact drone with 4K camera', rating: 4.8, stock: 20, brand: 'DJI' },
  { id: 'e24', name: 'Razer DeathAdder V3', price: 89, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Gaming mouse', rating: 4.6, stock: 85, brand: 'Razer' },
  { id: 'e25', name: 'Logitech MX Master 3S', price: 99, image: '/api/placeholder/300/300', category: 'Electronics', description: 'Wireless productivity mouse', rating: 4.7, stock: 60, brand: 'Logitech' },

  // Clothing (25 products)
  { id: 'c1', name: 'Nike Air Max 270', price: 150, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', category: 'Clothing', description: 'Comfortable running shoes', rating: 4.5, stock: 100, brand: 'Nike' },
  { id: 'c2', name: 'Adidas Ultraboost 22', price: 180, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop', category: 'Clothing', description: 'Premium running shoes', rating: 4.6, stock: 85, brand: 'Adidas' },
  { id: 'c3', name: 'Levi\'s 501 Original Jeans', price: 89, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop', category: 'Clothing', description: 'Classic straight-leg jeans', rating: 4.4, stock: 120, brand: 'Levi\'s' },
  { id: 'c4', name: 'Champion Reverse Weave Hoodie', price: 65, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Comfortable pullover hoodie', rating: 4.3, stock: 90, brand: 'Champion' },
  { id: 'c5', name: 'Uniqlo Heattech Crew Neck T-Shirt', price: 14.90, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Thermal base layer', rating: 4.2, stock: 200, brand: 'Uniqlo' },
  { id: 'c6', name: 'Patagonia Better Sweater Jacket', price: 139, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Fleece jacket for outdoor activities', rating: 4.7, stock: 45, brand: 'Patagonia' },
  { id: 'c7', name: 'Calvin Klein Cotton Boxer Briefs', price: 32, image: '/api/placeholder/300/300', category: 'Clothing', description: '3-pack underwear', rating: 4.3, stock: 150, brand: 'Calvin Klein' },
  { id: 'c8', name: 'H&M Slim Fit Chinos', price: 24.99, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Casual dress pants', rating: 4.0, stock: 110, brand: 'H&M' },
  { id: 'c9', name: 'Zara Oversized Blazer', price: 89.90, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Trendy oversized blazer', rating: 4.2, stock: 60, brand: 'Zara' },
  { id: 'c10', name: 'Gap Classic Fit Polo', price: 34.95, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Cotton polo shirt', rating: 4.1, stock: 95, brand: 'Gap' },
  { id: 'c11', name: 'Converse Chuck Taylor All Star', price: 65, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Classic canvas sneakers', rating: 4.4, stock: 130, brand: 'Converse' },
  { id: 'c12', name: 'Vans Old Skool', price: 65, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Skate shoes with side stripe', rating: 4.5, stock: 105, brand: 'Vans' },
  { id: 'c13', name: 'The North Face Nuptse Jacket', price: 279, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Insulated puffer jacket', rating: 4.8, stock: 35, brand: 'The North Face' },
  { id: 'c14', name: 'Tommy Hilfiger Logo T-Shirt', price: 39.50, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Classic logo tee', rating: 4.2, stock: 80, brand: 'Tommy Hilfiger' },
  { id: 'c15', name: 'Ralph Lauren Polo Shirt', price: 89, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Premium polo shirt', rating: 4.5, stock: 70, brand: 'Ralph Lauren' },
  { id: 'c16', name: 'Lululemon Align Leggings', price: 128, image: '/api/placeholder/300/300', category: 'Clothing', description: 'High-waisted yoga leggings', rating: 4.7, stock: 55, brand: 'Lululemon' },
  { id: 'c17', name: 'Under Armour HeatGear T-Shirt', price: 25, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Moisture-wicking athletic tee', rating: 4.3, stock: 90, brand: 'Under Armour' },
  { id: 'c18', name: 'Dockers Alpha Khaki Pants', price: 59.50, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Slim tapered khakis', rating: 4.2, stock: 75, brand: 'Dockers' },
  { id: 'c19', name: 'Carhartt Work Jacket', price: 149.99, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Durable work jacket', rating: 4.6, stock: 40, brand: 'Carhartt' },
  { id: 'c20', name: 'Hanes ComfortSoft T-Shirt Pack', price: 19.99, image: '/api/placeholder/300/300', category: 'Clothing', description: '6-pack basic tees', rating: 4.0, stock: 180, brand: 'Hanes' },
  { id: 'c21', name: 'Allbirds Tree Runners', price: 98, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Sustainable running shoes', rating: 4.3, stock: 65, brand: 'Allbirds' },
  { id: 'c22', name: 'Everlane Organic Cotton Tee', price: 18, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Sustainable basic tee', rating: 4.4, stock: 85, brand: 'Everlane' },
  { id: 'c23', name: 'Outdoor Research Ferrosi Jacket', price: 179, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Softshell outdoor jacket', rating: 4.6, stock: 30, brand: 'Outdoor Research' },
  { id: 'c24', name: 'Smartwool Merino Wool Socks', price: 21.95, image: '/api/placeholder/300/300', category: 'Clothing', description: 'Premium wool socks', rating: 4.5, stock: 120, brand: 'Smartwool' },
  { id: 'c25', name: 'Pacsun Mom Jeans', price: 59.95, image: '/api/placeholder/300/300', category: 'Clothing', description: 'High-waisted vintage jeans', rating: 4.1, stock: 70, brand: 'Pacsun' }
];
