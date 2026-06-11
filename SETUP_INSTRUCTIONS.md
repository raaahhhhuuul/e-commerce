# DataMart E-commerce with MySQL & Real-time Analytics

## 🎯 Project Overview

Complete e-commerce system with:
- **User Frontend** (Port 3000): Shopping, cart, checkout
- **Admin Analytics Dashboard** (Same frontend, Analytics page): Real-time order notifications, live analytics
- **Backend API** (Port 5000): MySQL database, Socket.io real-time updates
- **MySQL Database**: Users, Products, Orders tables

## 📋 Prerequisites

1. **Node.js** (v16 or higher)
2. **MySQL Server** (v5.7 or higher)
3. **npm** or **yarn**

## 🚀 Setup Instructions

### Step 1: Install MySQL

1. Download and install MySQL from [https://dev.mysql.com/downloads/mysql/](https://dev.mysql.com/downloads/mysql/)
2. During installation, set root password (or leave blank)
3. Start MySQL service

### Step 2: Create Database

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE datamart_ecommerce;
```

### Step 3: Configure Environment Variables

#### Backend Configuration

Create `.env` file in `backend` folder:

```env
# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=datamart_ecommerce
DB_USER=root
DB_PASSWORD=your_mysql_password

# Server Configuration
NODE_ENV=development
PORT=5000

# Frontend URLs for CORS
FRONTEND_URL=http://localhost:3000
```

#### Frontend Configuration

The frontend `.env` should already exist with:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### Step 4: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 5: Seed the Database

This will create tables and populate them with sample data:

```bash
cd backend
npm run seed
```

You should see:
```
✅ MySQL Database connection established successfully.
📦 Synchronizing database schema...
✅ Database schema synchronized

👥 Seeding users...
✅ Created 8 users

📦 Seeding products...
✅ Created 26 products

🛒 Seeding orders...
✅ Created 50 orders

🎉 Database seeding completed successfully!
```

### Step 6: Start the Servers

#### Option 1: Manual Start (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

#### Option 2: Use Batch Scripts (Windows)

Double-click `start.bat` in the root directory

## 🎮 Using the Application

### User Frontend (Port 3000)

1. Open browser: `http://localhost:3000`
2. Browse products by category
3. Add items to cart
4. Complete checkout process
5. Orders are saved to MySQL database

### Admin Analytics Dashboard

1. From landing page, click "Analytics Dashboard" or "Admin Login"
2. Navigate to **Analytics** page from sidebar
3. See real-time metrics:
   - Total Revenue
   - Total Orders
   - Average Order Value
   - Total Customers
4. **Real-time Features:**
   - 🟢 "Live Updates" badge shows connection status
   - 🔔 Notification counter shows new orders
   - 📦 Recent Orders table updates automatically
   - Toast notifications for each new order

### Testing Real-time Updates

1. Open Analytics Dashboard in one browser tab
2. Open User Frontend in another tab
3. Place an order from User Frontend
4. Watch Analytics Dashboard receive:
   - Instant toast notification
   - Updated metrics
   - New order in Recent Orders table
   - Notification counter increment

## 📊 Database Structure

### Users Table
- `user_id` (Primary Key)
- `name`, `email`, `phone`
- `address`, `city`, `state`, `zipcode`
- `role` (user/admin/analytics)

### Products Table
- `product_id` (Primary Key)
- `name`, `description`, `price`, `stock`
- `category`, `image_url`
- `rating`, `reviews_count`

### Orders Table
- `order_id` (Primary Key)
- `user_id` (Foreign Key → users)
- `product_id` (Foreign Key → products)
- `quantity`, `total_price`
- `status`, `payment_method`
- `order_date`

## 🔌 Socket.io Events

### Backend Emits:
- `new-order`: When order is placed
- `analytics-update`: Triggers analytics refresh
- `order-status-update`: When order status changes

### Frontend Listens:
- Analytics page joins 'admin-room'
- Receives real-time notifications
- Auto-refreshes data

## 🛠️ API Endpoints

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories/list` - Get categories

### Analytics
- `GET /api/analytics/realtime?period=30d` - Get analytics data
- `POST /api/analytics/hadoop` - Run Hadoop analysis

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user

## 🔧 Troubleshooting

### MySQL Connection Error
```
Error: ER_ACCESS_DENIED_ERROR
```
**Solution:** Check DB_USER and DB_PASSWORD in `.env`

### Port Already in Use
```
Error: EADDRINUSE
```
**Solution:** 
- Backend: Change PORT in backend/.env
- Frontend: Change PORT in frontend/.env

### Socket.io Not Connecting
**Solution:**
1. Ensure backend is running
2. Check REACT_APP_SOCKET_URL in frontend/.env
3. Check browser console for errors

### No Data in Analytics
**Solution:**
1. Run `npm run seed` in backend folder
2. Refresh Analytics page
3. Check MySQL database has data:
   ```sql
   USE datamart_ecommerce;
   SELECT COUNT(*) FROM orders;
   ```

## 📱 Features Checklist

- ✅ MySQL database with Sequelize ORM
- ✅ User, Product, Order models with associations
- ✅ Seed data script (8 users, 26 products, 50 orders)
- ✅ Socket.io real-time communication
- ✅ Order placement updates stock in MySQL
- ✅ Real-time order notifications to admin
- ✅ Live analytics dashboard
- ✅ Toast notifications for new orders
- ✅ Recent orders table with auto-update
- ✅ Connection status indicator
- ✅ CORS configured for both ports
- ✅ Ready for Apache Spark JDBC connection

## 🎯 Next Steps

1. **Apache Spark Integration:**
   - Connect to MySQL via JDBC
   - Run Spark SQL queries on orders table
   - Perform advanced analytics

2. **Enhanced Features:**
   - User authentication
   - Order history page
   - Product search and filters
   - Payment gateway integration

## 📞 Support

If you encounter issues:
1. Check all services are running
2. Verify MySQL is accessible
3. Check browser console for errors
4. Review backend logs

## 🎉 Success Indicators

You'll know everything is working when:
1. Backend shows: `✅ MySQL Database connection established`
2. Frontend shows: `🔌 Connected to real-time server!`
3. Analytics page shows "Live Updates" green badge
4. Placing an order triggers instant notification
5. Recent Orders table populates automatically
