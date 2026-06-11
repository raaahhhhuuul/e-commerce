const { testConnection } = require('./src/config/database');
const { sequelize } = require('./src/config/database');

async function testMySQLConnection() {
  console.log('🔍 Testing MySQL Connection...\n');
  
  console.log('Configuration:');
  console.log(`  Host: ${process.env.DB_HOST || 'localhost'}`);
  console.log(`  Port: ${process.env.DB_PORT || 3306}`);
  console.log(`  Database: ${process.env.DB_NAME || 'datamart_ecommerce'}`);
  console.log(`  User: ${process.env.DB_USER || 'root'}`);
  console.log(`  Password: ${process.env.DB_PASSWORD ? '***' : '(empty)'}\n`);

  try {
    // Test connection
    const connected = await testConnection();
    
    if (connected) {
      console.log('\n✅ MySQL connection successful!\n');
      
      // Try to query database version
      const [results] = await sequelize.query('SELECT VERSION() as version');
      console.log(`📊 MySQL Version: ${results[0].version}\n`);
      
      // Check if database exists
      const [databases] = await sequelize.query('SHOW DATABASES');
      const dbExists = databases.some(db => 
        db.Database === (process.env.DB_NAME || 'datamart_ecommerce')
      );
      
      if (dbExists) {
        console.log('✅ Database exists\n');
        
        // Check tables
        const [tables] = await sequelize.query('SHOW TABLES');
        if (tables.length > 0) {
          console.log('📋 Existing tables:');
          tables.forEach(table => {
            const tableName = Object.values(table)[0];
            console.log(`   - ${tableName}`);
          });
          console.log('');
        } else {
          console.log('⚠️  No tables found. Run "npm run seed" to create tables and populate data.\n');
        }
      } else {
        console.log('⚠️  Database does not exist. Please create it first:\n');
        console.log('   Option 1: mysql -u root -p < backend/setup-mysql.sql');
        console.log('   Option 2: CREATE DATABASE datamart_ecommerce;\n');
      }
      
      console.log('🎉 Connection test completed successfully!');
    } else {
      console.log('\n❌ MySQL connection failed!\n');
      console.log('Troubleshooting steps:');
      console.log('1. Verify MySQL is running');
      console.log('2. Check credentials in backend/.env file');
      console.log('3. Ensure database exists: CREATE DATABASE datamart_ecommerce;');
      console.log('4. Check firewall/port settings\n');
    }
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('\nCommon issues:');
    console.error('- Wrong password: Update DB_PASSWORD in .env');
    console.error('- MySQL not running: Start MySQL service');
    console.error('- Database not found: Run setup-mysql.sql first');
    console.error('- Port blocked: Check firewall settings\n');
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

testMySQLConnection();
