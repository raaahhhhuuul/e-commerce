const { sequelize, User, Product, Order } = require('../models');
const { testConnection, syncDatabase } = require('../config/database');

// Sample users data
const usersData = [
  { name: 'John Doe', email: 'john@example.com', phone: '+1-555-0101', address: '123 Main St', city: 'New York', state: 'NY', zipcode: '10001', role: 'user' },
  { name: 'Jane Smith', email: 'jane@example.com', phone: '+1-555-0102', address: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zipcode: '90001', role: 'user' },
  { name: 'Admin User', email: 'admin@datamart.com', phone: '+1-555-0103', address: '789 Admin Blvd', city: 'Chicago', state: 'IL', zipcode: '60601', role: 'admin' },
  { name: 'Analytics User', email: 'analytics@datamart.com', phone: '+1-555-0104', address: '321 Data Lane', city: 'Seattle', state: 'WA', zipcode: '98101', role: 'analytics' },
  { name: 'Alice Johnson', email: 'alice@example.com', phone: '+1-555-0105', address: '555 Elm St', city: 'Boston', state: 'MA', zipcode: '02101', role: 'user' },
  { name: 'Bob Williams', email: 'bob@example.com', phone: '+1-555-0106', address: '777 Pine Rd', city: 'Austin', state: 'TX', zipcode: '73301', role: 'user' },
  { name: 'Carol Davis', email: 'carol@example.com', phone: '+1-555-0107', address: '999 Maple Dr', city: 'Denver', state: 'CO', zipcode: '80201', role: 'user' },
  { name: 'David Brown', email: 'david@example.com', phone: '+1-555-0108', address: '111 Cedar Ln', city: 'Miami', state: 'FL', zipcode: '33101', role: 'user' }
];

// Sample products data (matching your e-commerce categories)
const productsData = [
  // Electronics
  { name: 'Wireless Headphones', description: 'Premium noise-canceling wireless headphones', price: 199.99, stock: 50, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e', rating: 4.5, reviews_count: 120 },
  { name: 'Smart Watch', description: 'Fitness tracking smartwatch with heart rate monitor', price: 299.99, stock: 35, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', rating: 4.7, reviews_count: 95 },
  { name: 'Laptop Stand', description: 'Ergonomic aluminum laptop stand', price: 49.99, stock: 100, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46', rating: 4.3, reviews_count: 78 },
  { name: 'USB-C Hub', description: '7-in-1 USB-C hub with HDMI and SD card reader', price: 39.99, stock: 75, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1625948515291-69613efd103f', rating: 4.4, reviews_count: 56 },
  { name: 'Bluetooth Speaker', description: 'Portable waterproof Bluetooth speaker', price: 79.99, stock: 60, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1', rating: 4.6, reviews_count: 142 },
  
  // Fashion
  { name: 'Leather Jacket', description: 'Genuine leather jacket with modern fit', price: 249.99, stock: 25, category: 'Fashion', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5', rating: 4.8, reviews_count: 67 },
  { name: 'Running Shoes', description: 'Lightweight running shoes with cushioned sole', price: 129.99, stock: 80, category: 'Fashion', image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', rating: 4.5, reviews_count: 203 },
  { name: 'Designer Sunglasses', description: 'UV protection polarized sunglasses', price: 159.99, stock: 40, category: 'Fashion', image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f', rating: 4.6, reviews_count: 89 },
  { name: 'Canvas Backpack', description: 'Durable canvas backpack with laptop compartment', price: 69.99, stock: 55, category: 'Fashion', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', rating: 4.4, reviews_count: 112 },
  
  // Home & Garden
  { name: 'Coffee Maker', description: 'Programmable coffee maker with thermal carafe', price: 89.99, stock: 45, category: 'Home & Garden', image_url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6', rating: 4.5, reviews_count: 156 },
  { name: 'Indoor Plant Set', description: 'Set of 3 low-maintenance indoor plants', price: 34.99, stock: 70, category: 'Home & Garden', image_url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411', rating: 4.7, reviews_count: 98 },
  { name: 'Throw Pillows', description: 'Set of 4 decorative throw pillows', price: 44.99, stock: 90, category: 'Home & Garden', image_url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2', rating: 4.3, reviews_count: 74 },
  
  // Sports & Fitness
  { name: 'Yoga Mat', description: 'Non-slip eco-friendly yoga mat', price: 29.99, stock: 120, category: 'Sports & Fitness', image_url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f', rating: 4.6, reviews_count: 187 },
  { name: 'Dumbbell Set', description: 'Adjustable dumbbell set 5-25 lbs', price: 149.99, stock: 30, category: 'Sports & Fitness', image_url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61', rating: 4.8, reviews_count: 134 },
  { name: 'Resistance Bands', description: 'Set of 5 resistance bands with handles', price: 24.99, stock: 85, category: 'Sports & Fitness', image_url: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc', rating: 4.4, reviews_count: 92 },
  
  // Beauty & Health
  { name: 'Skincare Set', description: 'Complete skincare routine set', price: 79.99, stock: 65, category: 'Beauty & Health', image_url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571', rating: 4.7, reviews_count: 145 },
  { name: 'Electric Toothbrush', description: 'Rechargeable electric toothbrush with timer', price: 59.99, stock: 50, category: 'Beauty & Health', image_url: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04', rating: 4.5, reviews_count: 167 },
  { name: 'Hair Dryer', description: 'Professional ionic hair dryer', price: 89.99, stock: 40, category: 'Beauty & Health', image_url: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da', rating: 4.6, reviews_count: 103 },
  
  // Books & Media
  { name: 'Bestseller Novel', description: 'Latest bestselling fiction novel', price: 19.99, stock: 150, category: 'Books & Media', image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f', rating: 4.4, reviews_count: 234 },
  { name: 'Cookbook', description: 'Healthy recipes cookbook', price: 24.99, stock: 100, category: 'Books & Media', image_url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061', rating: 4.6, reviews_count: 178 },
  
  // Automotive
  { name: 'Car Phone Mount', description: 'Universal car phone holder', price: 19.99, stock: 110, category: 'Automotive', image_url: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b', rating: 4.3, reviews_count: 156 },
  { name: 'Dash Cam', description: 'HD dash camera with night vision', price: 99.99, stock: 35, category: 'Automotive', image_url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2', rating: 4.5, reviews_count: 89 },
  
  // Toys & Games
  { name: 'Board Game', description: 'Strategy board game for family fun', price: 34.99, stock: 75, category: 'Toys & Games', image_url: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09', rating: 4.7, reviews_count: 201 },
  { name: 'Building Blocks Set', description: '500-piece building blocks set', price: 44.99, stock: 60, category: 'Toys & Games', image_url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b', rating: 4.8, reviews_count: 167 },
  
  // Food & Beverages
  { name: 'Organic Coffee Beans', description: 'Premium organic coffee beans 1lb', price: 18.99, stock: 200, category: 'Food & Beverages', image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e', rating: 4.6, reviews_count: 312 },
  { name: 'Green Tea Set', description: 'Assorted green tea collection', price: 24.99, stock: 130, category: 'Food & Beverages', image_url: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9', rating: 4.5, reviews_count: 198 }
];

// Function to seed database
async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Test connection
    const connected = await testConnection();
    if (!connected) {
      throw new Error('Database connection failed');
    }

    // Sync database (drop and recreate tables)
    console.log('📦 Synchronizing database schema...');
    await syncDatabase(true); // force: true will drop existing tables
    console.log('✅ Database schema synchronized\n');

    // Seed Users
    console.log('👥 Seeding users...');
    const users = await User.bulkCreate(usersData);
    console.log(`✅ Created ${users.length} users\n`);

    // Seed Products
    console.log('📦 Seeding products...');
    const products = await Product.bulkCreate(productsData);
    console.log(`✅ Created ${products.length} products\n`);

    // Seed Orders (create some sample orders)
    console.log('🛒 Seeding orders...');
    const ordersData = [];
    
    // Generate random orders
    for (let i = 0; i < 50; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      const totalPrice = (parseFloat(randomProduct.price) * quantity).toFixed(2);
      
      // Random date within last 30 days
      const randomDate = new Date();
      randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30));
      
      ordersData.push({
        user_id: randomUser.user_id,
        product_id: randomProduct.product_id,
        quantity: quantity,
        total_price: totalPrice,
        status: ['pending', 'processing', 'shipped', 'delivered'][Math.floor(Math.random() * 4)],
        payment_method: ['credit_card', 'debit_card', 'paypal', 'cash_on_delivery'][Math.floor(Math.random() * 4)],
        shipping_address: randomUser.address,
        order_date: randomDate
      });
    }

    const orders = await Order.bulkCreate(ordersData);
    console.log(`✅ Created ${orders.length} orders\n`);

    console.log('🎉 Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Products: ${products.length}`);
    console.log(`   - Orders: ${orders.length}`);
    console.log('\n✅ Ready for Apache Spark JDBC connection!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
