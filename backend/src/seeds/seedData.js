const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const connectDB = require('../config/database');

// Sample users data
const users = [
  {
    name: 'Admin User',
    email: 'admin@ecommerce.com',
    password: 'admin123',
    role: 'admin',
    isActive: true,
    emailVerified: true
  },
  {
    name: 'John Seller',
    email: 'john.seller@example.com',
    password: 'seller123',
    role: 'seller',
    phone: '+1234567890',
    address: {
      street: '123 Business St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    isActive: true,
    emailVerified: true
  },
  {
    name: 'Jane Seller',
    email: 'jane.seller@example.com',
    password: 'seller123',
    role: 'seller',
    phone: '+1234567891',
    address: {
      street: '456 Commerce Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'USA'
    },
    isActive: true,
    emailVerified: true
  },
  {
    name: 'Alice Customer',
    email: 'alice@example.com',
    password: 'customer123',
    role: 'customer',
    phone: '+1234567892',
    address: {
      street: '789 Main St',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'USA'
    },
    isActive: true,
    emailVerified: true
  },
  {
    name: 'Bob Customer',
    email: 'bob@example.com',
    password: 'customer123',
    role: 'customer',
    phone: '+1234567893',
    address: {
      street: '321 Oak Ave',
      city: 'Houston',
      state: 'TX',
      zipCode: '77001',
      country: 'USA'
    },
    isActive: true,
    emailVerified: true
  }
];

// Sample products data
const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 89.99,
    category: 'Electronics',
    brand: 'AudioTech',
    stock: 50,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        alt: 'Wireless Bluetooth Headphones'
      }
    ],
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Weight': '250g',
      'Color': 'Black'
    },
    tags: ['wireless', 'bluetooth', 'headphones', 'audio'],
    featured: true,
    status: 'active'
  },
  {
    name: 'Smartphone Case',
    description: 'Durable protective case for smartphones with shock absorption and wireless charging compatibility.',
    price: 24.99,
    category: 'Accessories',
    brand: 'ProtectPro',
    stock: 100,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500',
        alt: 'Smartphone Case'
      }
    ],
    specifications: {
      'Material': 'TPU + PC',
      'Compatibility': 'Universal',
      'Features': 'Wireless Charging Compatible'
    },
    tags: ['case', 'protection', 'smartphone', 'accessories'],
    status: 'active'
  },
  {
    name: 'Fitness Tracker Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life. Track your health and fitness goals.',
    price: 149.99,
    category: 'Electronics',
    brand: 'FitTech',
    stock: 30,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
        alt: 'Fitness Tracker Watch'
      }
    ],
    specifications: {
      'Display': '1.4 inch AMOLED',
      'Battery': '7 days',
      'Water Resistance': '5ATM',
      'GPS': 'Built-in'
    },
    tags: ['fitness', 'tracker', 'watch', 'health'],
    featured: true,
    status: 'active'
  },
  {
    name: 'Portable Power Bank',
    description: 'High-capacity 20000mAh power bank with fast charging and multiple USB ports. Never run out of battery again.',
    price: 39.99,
    category: 'Electronics',
    brand: 'PowerMax',
    stock: 75,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1609592806787-3d9c5d1c8c8f?w=500',
        alt: 'Portable Power Bank'
      }
    ],
    specifications: {
      'Capacity': '20000mAh',
      'Output': '18W Fast Charging',
      'Ports': '2 USB-A, 1 USB-C',
      'Weight': '400g'
    },
    tags: ['power bank', 'portable', 'charging', 'battery'],
    status: 'active'
  },
  {
    name: 'Gaming Mouse',
    description: 'Professional gaming mouse with RGB lighting, programmable buttons, and high-precision sensor.',
    price: 59.99,
    category: 'Electronics',
    brand: 'GamePro',
    stock: 40,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
        alt: 'Gaming Mouse'
      }
    ],
    specifications: {
      'DPI': '16000',
      'Buttons': '8 Programmable',
      'Lighting': 'RGB',
      'Connection': 'USB Wired'
    },
    tags: ['gaming', 'mouse', 'rgb', 'computer'],
    status: 'active'
  },
  {
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    price: 29.99,
    category: 'Accessories',
    brand: 'ChargeTech',
    stock: 60,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500',
        alt: 'Wireless Charging Pad'
      }
    ],
    specifications: {
      'Output': '15W Fast Charging',
      'Compatibility': 'Qi-enabled devices',
      'Design': 'Slim profile',
      'Indicator': 'LED status light'
    },
    tags: ['wireless', 'charging', 'pad', 'qi'],
    status: 'active'
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with 360-degree sound, waterproof design, and 12-hour battery life.',
    price: 79.99,
    category: 'Electronics',
    brand: 'SoundWave',
    stock: 35,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        alt: 'Bluetooth Speaker'
      }
    ],
    specifications: {
      'Sound': '360-degree audio',
      'Battery': '12 hours',
      'Water Resistance': 'IPX7',
      'Connectivity': 'Bluetooth 5.0'
    },
    tags: ['bluetooth', 'speaker', 'portable', 'waterproof'],
    featured: true,
    status: 'active'
  },
  {
    name: 'USB-C Hub',
    description: 'Multi-port USB-C hub with HDMI, USB 3.0, and SD card slots. Perfect for laptops and tablets.',
    price: 49.99,
    category: 'Accessories',
    brand: 'ConnectPro',
    stock: 45,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500',
        alt: 'USB-C Hub'
      }
    ],
    specifications: {
      'Ports': 'HDMI, 3x USB 3.0, SD/microSD',
      'Compatibility': 'USB-C devices',
      'Resolution': '4K HDMI output',
      'Material': 'Aluminum alloy'
    },
    tags: ['usb-c', 'hub', 'adapter', 'connectivity'],
    status: 'active'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    // Create users
    console.log('Creating users...');
    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }

    // Get sellers for products
    const sellers = createdUsers.filter(user => user.role === 'seller');
    const customers = createdUsers.filter(user => user.role === 'customer');

    // Create products
    console.log('Creating products...');
    const createdProducts = [];
    for (let i = 0; i < products.length; i++) {
      const productData = {
        ...products[i],
        seller: sellers[i % sellers.length]._id
      };
      const product = new Product(productData);
      await product.save();
      createdProducts.push(product);
    }

    // Create sample orders
    console.log('Creating sample orders...');
    const sampleOrders = [
      {
        customer: customers[0]._id,
        items: [
          {
            product: createdProducts[0]._id,
            quantity: 1,
            price: createdProducts[0].price,
            seller: createdProducts[0].seller
          }
        ],
        paymentMethod: 'credit_card',
        status: 'delivered',
        paymentStatus: 'paid',
        shippingAddress: {
          name: customers[0].name,
          street: customers[0].address.street,
          city: customers[0].address.city,
          state: customers[0].address.state,
          zipCode: customers[0].address.zipCode,
          country: customers[0].address.country,
          phone: customers[0].phone
        },
        shipping: {
          method: 'standard',
          cost: 9.99
        }
      },
      {
        customer: customers[1]._id,
        items: [
          {
            product: createdProducts[1]._id,
            quantity: 2,
            price: createdProducts[1].price,
            seller: createdProducts[1].seller
          },
          {
            product: createdProducts[2]._id,
            quantity: 1,
            price: createdProducts[2].price,
            seller: createdProducts[2].seller
          }
        ],
        paymentMethod: 'paypal',
        status: 'shipped',
        paymentStatus: 'paid',
        shippingAddress: {
          name: customers[1].name,
          street: customers[1].address.street,
          city: customers[1].address.city,
          state: customers[1].address.state,
          zipCode: customers[1].address.zipCode,
          country: customers[1].address.country,
          phone: customers[1].phone
        },
        shipping: {
          method: 'express',
          cost: 19.99,
          trackingNumber: 'TRK123456789'
        }
      },
      {
        customer: customers[0]._id,
        items: [
          {
            product: createdProducts[3]._id,
            quantity: 1,
            price: createdProducts[3].price,
            seller: createdProducts[3].seller
          }
        ],
        paymentMethod: 'credit_card',
        status: 'processing',
        paymentStatus: 'paid',
        shippingAddress: {
          name: customers[0].name,
          street: customers[0].address.street,
          city: customers[0].address.city,
          state: customers[0].address.state,
          zipCode: customers[0].address.zipCode,
          country: customers[0].address.country,
          phone: customers[0].phone
        },
        shipping: {
          method: 'standard',
          cost: 9.99
        }
      }
    ];

    for (const orderData of sampleOrders) {
      const order = new Order(orderData);
      order.calculateTotal();
      await order.save();
    }

    // Add some reviews to products
    console.log('Adding product reviews...');
    createdProducts[0].reviews.push({
      user: customers[0]._id,
      rating: 5,
      comment: 'Excellent sound quality and battery life!'
    });
    createdProducts[0].calculateAverageRating();
    await createdProducts[0].save();

    createdProducts[2].reviews.push({
      user: customers[1]._id,
      rating: 4,
      comment: 'Great fitness tracker, very accurate!'
    });
    createdProducts[2].calculateAverageRating();
    await createdProducts[2].save();

    console.log('✅ Database seeded successfully!');
    console.log(`Created ${createdUsers.length} users`);
    console.log(`Created ${createdProducts.length} products`);
    console.log(`Created ${sampleOrders.length} orders`);
    
    console.log('\n📧 Login Credentials:');
    console.log('Admin: admin@ecommerce.com / admin123');
    console.log('Seller 1: john.seller@example.com / seller123');
    console.log('Seller 2: jane.seller@example.com / seller123');
    console.log('Customer 1: alice@example.com / customer123');
    console.log('Customer 2: bob@example.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
