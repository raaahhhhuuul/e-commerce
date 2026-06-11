# MySQL Database Setup Guide for DataMart E-commerce

## Prerequisites

1. **Install MySQL Server**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use XAMPP/WAMP which includes MySQL
   - Default port: 3306

2. **Verify MySQL is Running**
   ```bash
   # Check if MySQL service is running
   # Windows: Open Services and look for MySQL
   # Or check in XAMPP/WAMP control panel
   ```

## Quick Setup Steps

### Step 1: Configure Database Credentials

Edit `backend/.env` file with your MySQL credentials:

```env
# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=datamart_ecommerce
DB_USER=root
DB_PASSWORD=your_mysql_password_here
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password.

### Step 2: Create Database

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p
```
Then run:
```sql
CREATE DATABASE datamart_ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;
```

**Option B: Using SQL File**
```bash
mysql -u root -p < backend/setup-mysql.sql
```

**Option C: Using phpMyAdmin (if using XAMPP/WAMP)**
1. Open http://localhost/phpmyadmin
2. Click "New" to create database
3. Name it: `datamart_ecommerce`
4. Choose utf8mb4_unicode_ci collation
5. Click "Create"

### Step 3: Seed Database with Sample Data

Run from the project root:
```bash
cd backend
npm run seed
```

This will:
- ✅ Create all tables (users, products, orders)
- ✅ Insert 8 sample users
- ✅ Insert 26 sample products across 9 categories
- ✅ Insert 50 sample orders
- ✅ Set up relationships and indexes

### Step 4: Verify Database

**Check tables were created:**
```sql
USE datamart_ecommerce;
SHOW TABLES;
```

You should see:
- users
- products
- orders

**Check data:**
```sql
SELECT COUNT(*) FROM users;    -- Should return 8
SELECT COUNT(*) FROM products; -- Should return 26
SELECT COUNT(*) FROM orders;   -- Should return 50
```

## Database Schema

### Users Table
```sql
- user_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(100))
- email (VARCHAR(150), UNIQUE)
- phone (VARCHAR(20))
- address (TEXT)
- city (VARCHAR(100))
- state (VARCHAR(100))
- zipcode (VARCHAR(20))
- role (ENUM: 'user', 'admin', 'analytics')
- created_at (DATETIME)
- updated_at (DATETIME)
```

### Products Table
```sql
- product_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(200))
- description (TEXT)
- price (DECIMAL(10,2))
- stock (INT)
- category (VARCHAR(100))
- image_url (VARCHAR(500))
- rating (DECIMAL(3,2))
- reviews_count (INT)
- is_active (BOOLEAN)
- created_at (DATETIME)
- updated_at (DATETIME)
```

### Orders Table
```sql
- order_id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY -> users.user_id)
- product_id (INT, FOREIGN KEY -> products.product_id)
- quantity (INT)
- total_price (DECIMAL(10,2))
- status (ENUM: 'pending', 'processing', 'shipped', 'delivered', 'cancelled')
- payment_method (VARCHAR(50))
- shipping_address (TEXT)
- order_date (DATETIME)
- created_at (DATETIME)
- updated_at (DATETIME)
```

## Product Categories

The database includes products in these categories:
1. Electronics (5 products)
2. Fashion (4 products)
3. Home & Garden (3 products)
4. Sports & Fitness (3 products)
5. Beauty & Health (3 products)
6. Books & Media (2 products)
7. Automotive (2 products)
8. Toys & Games (2 products)
9. Food & Beverages (2 products)

## Sample Users

| Email | Password | Role |
|-------|----------|------|
| admin@datamart.com | (not set) | admin |
| analytics@datamart.com | (not set) | analytics |
| john@example.com | (not set) | user |
| jane@example.com | (not set) | user |

## Troubleshooting

### Error: Access denied for user 'root'@'localhost'
- Check your MySQL password in `.env` file
- Verify MySQL service is running

### Error: Unknown database 'datamart_ecommerce'
- Run Step 2 to create the database first

### Error: ER_NOT_SUPPORTED_AUTH_MODE
- MySQL 8.0+ uses new authentication. Run:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

### Port 3306 already in use
- Another MySQL instance is running
- Change DB_PORT in .env to a different port

## Apache Spark Integration

Once the database is set up, you can connect Apache Spark using JDBC:

```python
# Spark JDBC Connection
jdbc_url = "jdbc:mysql://localhost:3306/datamart_ecommerce"
connection_properties = {
    "user": "root",
    "password": "your_password",
    "driver": "com.mysql.cj.jdbc.Driver"
}

# Read data
df = spark.read.jdbc(
    url=jdbc_url,
    table="orders",
    properties=connection_properties
)
```

## Useful MySQL Commands

```sql
-- View all users
SELECT * FROM users;

-- View all products
SELECT * FROM products;

-- View orders with user and product details
SELECT 
    o.order_id,
    u.name as user_name,
    p.name as product_name,
    o.quantity,
    o.total_price,
    o.status,
    o.order_date
FROM orders o
JOIN users u ON o.user_id = u.user_id
JOIN products p ON o.product_id = p.product_id
ORDER BY o.order_date DESC;

-- Get total revenue
SELECT SUM(total_price) as total_revenue FROM orders;

-- Get orders by status
SELECT status, COUNT(*) as count FROM orders GROUP BY status;

-- Get top selling products
SELECT 
    p.name,
    COUNT(o.order_id) as order_count,
    SUM(o.quantity) as total_quantity
FROM orders o
JOIN products p ON o.product_id = p.product_id
GROUP BY p.product_id
ORDER BY order_count DESC
LIMIT 10;
```

## Next Steps

1. ✅ Database is ready
2. Start backend server: `npm start`
3. Backend API will be available at: http://localhost:5000
4. Test API endpoints:
   - GET http://localhost:5000/api/products
   - GET http://localhost:5000/api/orders
   - GET http://localhost:5000/api/users
   - GET http://localhost:5000/api/analytics

## Support

For issues or questions, check:
- MySQL logs: Usually in MySQL data directory
- Backend logs: Console output when running `npm start`
- Sequelize documentation: https://sequelize.org/
