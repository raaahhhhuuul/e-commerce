const { connectDB } = require('./src/config/database');
const User = require('./src/models/User');
const Product = require('./src/models/Product');
const Order = require('./src/models/Order');

async function testPostgreSQL() {
  try {
    console.log('🔄 Testing PostgreSQL connection...');
    
    // Connect to database
    await connectDB();
    console.log('✅ PostgreSQL connected successfully');

    // Test User model
    console.log('🔄 Testing User model...');
    const userCount = await User.count();
    console.log(`✅ User model working - ${userCount} users found`);

    // Test Product model
    console.log('🔄 Testing Product model...');
    const productCount = await Product.count();
    console.log(`✅ Product model working - ${productCount} products found`);

    // Test Order model
    console.log('🔄 Testing Order model...');
    const orderCount = await Order.count();
    console.log(`✅ Order model working - ${orderCount} orders found`);

    console.log('\n🎉 All PostgreSQL models are working correctly!');
    console.log('📊 Database Summary:');
    console.log(`   Users: ${userCount}`);
    console.log(`   Products: ${productCount}`);
    console.log(`   Orders: ${orderCount}`);

  } catch (error) {
    console.error('❌ PostgreSQL test failed:', error.message);
    console.error('💡 Make sure PostgreSQL is running and configured correctly');
    process.exit(1);
  }
}

// Run the test
testPostgreSQL();

