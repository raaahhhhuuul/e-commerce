# 🚀 Quick Start: MySQL Database Setup

## Step-by-Step Guide

### 1️⃣ Set Your MySQL Password

Edit `backend/.env` and add your MySQL password:

```env
DB_PASSWORD=your_mysql_root_password
```

### 2️⃣ Create the Database

**Option A - Using MySQL Command Line:**
```bash
mysql -u root -p
```
Then type:
```sql
CREATE DATABASE datamart_ecommerce;
exit;
```

**Option B - Using phpMyAdmin (XAMPP/WAMP):**
1. Go to http://localhost/phpmyadmin
2. Click "New"
3. Database name: `datamart_ecommerce`
4. Click "Create"

### 3️⃣ Test Connection

```bash
cd backend
npm run test:mysql
```

You should see: ✅ MySQL connection successful!

### 4️⃣ Seed Database with Data

```bash
npm run seed
```

This creates:
- ✅ 8 users (including admin)
- ✅ 26 products across 9 categories
- ✅ 50 sample orders

### 5️⃣ Start the Backend

```bash
npm start
```

Backend will run on: http://localhost:5000

### 6️⃣ Verify API Works

Open browser and test:
- http://localhost:5000/health
- http://localhost:5000/api/products
- http://localhost:5000/api/orders

## 🎉 Done!

Your MySQL database is now fully functional with:
- Complete e-commerce schema
- Sample data for testing
- Ready for Apache Spark JDBC connection
- Real-time analytics support

## 📊 Database Contents

| Table | Records | Description |
|-------|---------|-------------|
| users | 8 | Customer and admin accounts |
| products | 26 | Products across 9 categories |
| orders | 50 | Sample order history |

## 🔧 Troubleshooting

**Connection failed?**
- Check MySQL is running
- Verify password in `.env`
- Ensure port 3306 is open

**Database not found?**
- Run Step 2 again to create database

**Need help?**
- See detailed guide: `backend/MYSQL_SETUP.md`
- Check MySQL logs
- Verify credentials

## 📝 Next Steps

1. ✅ Database ready
2. Connect Apache Spark using JDBC
3. Run analytics queries
4. Build dashboards
5. Process big data!

## 🔗 JDBC Connection String

```
jdbc:mysql://localhost:3306/datamart_ecommerce
User: root
Password: (your password)
Driver: com.mysql.cj.jdbc.Driver
```
