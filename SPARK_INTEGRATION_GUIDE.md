# 🚀 Apache Spark Integration Guide for DataMart E-commerce

## Overview

This integration adds powerful Apache Spark analytics and ML capabilities to your existing e-commerce platform **without affecting any current functionality**.

### Features Added

1. **📊 Sales & Revenue Analytics**
   - Daily/weekly/monthly trends
   - Revenue by status and payment method
   - Hourly sales patterns
   - Growth rate calculations

2. **📦 Product Performance Analytics**
   - Best/worst performing products
   - Category performance analysis
   - Inventory insights (low stock, high turnover)
   - Trending products detection

3. **👥 Customer Insights**
   - Top customers by revenue and frequency
   - RFM (Recency, Frequency, Monetary) segmentation
   - Purchase frequency analysis
   - Geographic insights

4. **🔮 Sales Forecasting (MLlib)**
   - 30-day sales predictions per product
   - Category-level forecasting
   - Linear regression models
   - Accuracy metrics (RMSE, MAE, R²)

5. **🎯 Recommendation System (MLlib)**
   - Collaborative filtering using ALS
   - Personalized product recommendations
   - Similar product suggestions
   - Trending products detection

## 📁 Project Structure

```
backend/
├── spark/
│   ├── config.py                    # Spark configuration
│   ├── requirements.txt             # Python dependencies
│   ├── run_all.py                   # Master runner
│   ├── scheduler.py                 # Batch scheduler
│   ├── analytics/
│   │   ├── sales_analytics.py       # Sales analytics job
│   │   ├── product_analytics.py     # Product analytics job
│   │   └── customer_analytics.py    # Customer analytics job
│   ├── ml/
│   │   ├── sales_forecasting.py     # Forecasting model
│   │   └── recommendation_system.py # Recommendation model
│   └── mysql-connector-j-8.0.33.jar # MySQL JDBC driver
├── spark_output/
│   ├── analytics/                   # Analytics results (JSON)
│   ├── recommendations/             # Recommendations (JSON)
│   └── models/                      # Saved ML models
└── src/
    └── routes/
        └── spark.js                 # API endpoints

frontend/
└── src/
    ├── pages/
    │   └── SparkAnalytics.tsx       # Admin dashboard
    └── components/
        └── RecommendationsSection.tsx # User recommendations
```

## 🛠️ Installation & Setup

### Step 1: Install Python Dependencies

```bash
cd backend/spark
pip install -r requirements.txt
```

### Step 2: Download MySQL JDBC Driver

Download `mysql-connector-j-8.0.33.jar` from:
https://dev.mysql.com/downloads/connector/j/

Place it in `backend/spark/` directory.

### Step 3: Configure Environment

Ensure your `backend/.env` has MySQL configuration:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=datamart_ecommerce
DB_USER=root
DB_PASSWORD=your_password
```

### Step 4: Verify MySQL Database

Ensure you have data in MySQL:

```bash
cd backend
npm run seed  # If not already done
```

### Step 5: Test Spark Installation

```bash
cd backend/spark
python -c "import pyspark; print(pyspark.__version__)"
```

Should output: `3.5.0`

## 🚀 Running Spark Jobs

### Option 1: Run All Jobs Once

```bash
cd backend/spark
python run_all.py
```

This runs all analytics and ML jobs sequentially.

### Option 2: Run Individual Jobs

```bash
# Sales Analytics
python analytics/sales_analytics.py

# Product Analytics
python analytics/product_analytics.py

# Customer Analytics
python analytics/customer_analytics.py

# Sales Forecasting
python ml/sales_forecasting.py

# Recommendation System
python ml/recommendation_system.py
```

### Option 3: Start Scheduler (Automated)

```bash
cd backend/spark
python scheduler.py
```

Schedule:
- **Full Analytics**: Daily at 2:00 AM
- **Quick Analytics**: Every 6 hours
- **Recommendations**: Every 4 hours

## 📡 API Endpoints

All Spark endpoints are under `/api/spark`:

### Analytics Endpoints

```typescript
// Get sales analytics
GET /api/spark/sales-analytics

// Get product analytics
GET /api/spark/product-analytics

// Get customer analytics
GET /api/spark/customer-analytics

// Get sales forecasting
GET /api/spark/sales-forecasting

// Get dashboard summary (all combined)
GET /api/spark/dashboard
```

### Recommendation Endpoints

```typescript
// Get all recommendations
GET /api/spark/recommendations

// Get recommendations for specific user
GET /api/spark/recommendations/user/:userId

// Get similar products
GET /api/spark/recommendations/product/:productId

// Get trending products
GET /api/spark/trending
```

### Job Control

```typescript
// Run all Spark jobs
POST /api/spark/run-analytics
```

## 🎨 Frontend Integration

### Admin Dashboard

Add to your admin routes:

```typescript
import SparkAnalytics from './pages/SparkAnalytics';

// In your router
<Route path="/spark-analytics" element={<SparkAnalytics />} />
```

Access at: `http://localhost:3000/spark-analytics`

### User Recommendations

Add to your e-commerce page:

```typescript
import RecommendationsSection from './components/RecommendationsSection';

// In your component
<RecommendationsSection
  userId={currentUserId}
  productId={currentProductId}
  onProductClick={handleProductClick}
  onAddToCart={handleAddToCart}
/>
```

## 📊 Sample TypeScript Integration

### Fetching Analytics Data

```typescript
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Get sales analytics
const getSalesAnalytics = async () => {
  const response = await axios.get(`${API_BASE}/spark/sales-analytics`);
  return response.data.data;
};

// Get recommendations for user
const getUserRecommendations = async (userId: number) => {
  const response = await axios.get(
    `${API_BASE}/spark/recommendations/user/${userId}`
  );
  return response.data.data.recommendations;
};

// Run Spark jobs
const runSparkJobs = async () => {
  await axios.post(`${API_BASE}/spark/run-analytics`);
  console.log('Spark jobs started');
};
```

### Using Recommendations Component

```typescript
import React from 'react';
import RecommendationsSection from './components/RecommendationsSection';

const ProductPage = () => {
  const currentUserId = 1; // From auth context
  const currentProductId = 5; // Current product being viewed

  const handleProductClick = (productId: number) => {
    // Navigate to product detail
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = (product: any) => {
    // Add to cart logic
    addToCart(product);
  };

  return (
    <div>
      {/* Your existing product content */}
      
      {/* Spark-powered recommendations */}
      <RecommendationsSection
        userId={currentUserId}
        productId={currentProductId}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};
```

## 🔄 Workflow

### Initial Setup

1. Install dependencies
2. Configure MySQL
3. Seed database
4. Run Spark jobs once

### Daily Operations

1. **Automated**: Scheduler runs jobs automatically
2. **Manual**: Admin can trigger jobs from dashboard
3. **Real-time**: API serves cached results instantly

### Data Flow

```
MySQL Database
    ↓
Spark Analytics Jobs (Python)
    ↓
JSON Output Files
    ↓
Node.js API (Express)
    ↓
React Frontend (TypeScript)
```

## 📈 Performance Considerations

### Large Datasets

- Spark automatically handles large datasets efficiently
- Partitioning configured for optimal performance
- Results cached as JSON for fast API responses

### Batch Processing

- Analytics run in background
- No impact on user-facing operations
- Results updated periodically

### Scalability

- Can scale to millions of records
- Distributed processing ready
- Add more Spark workers as needed

## 🐛 Troubleshooting

### Spark Job Fails

```bash
# Check Python version (requires 3.8+)
python --version

# Verify PySpark installation
python -c "import pyspark; print('OK')"

# Check MySQL connection
python -c "import mysql.connector; print('OK')"
```

### No Data in Results

```bash
# Ensure database has data
cd backend
npm run seed

# Run jobs manually to see errors
cd backend/spark
python run_all.py
```

### API Returns 404

```bash
# Check output files exist
ls backend/spark_output/analytics/
ls backend/spark_output/recommendations/

# Run jobs to generate data
cd backend/spark
python run_all.py
```

### JDBC Connection Error

- Download MySQL JDBC driver
- Place in `backend/spark/` directory
- Update path in `config.py` if needed

## 🔒 Security Notes

- Spark jobs run server-side only
- No direct database access from frontend
- API endpoints can be protected with auth middleware
- Results cached as JSON (no sensitive data exposure)

## 📝 Customization

### Adjust Forecast Period

Edit `ml/sales_forecasting.py`:

```python
# Change from 30 to 60 days
for i in range(1, 61):  # Was range(1, 31)
    future_date = base_date + timedelta(days=i)
```

### Modify Recommendation Count

Edit `ml/recommendation_system.py`:

```python
# Change number of recommendations
user_recs = model.recommendForAllUsers(20)  # Was 10
```

### Add New Analytics

1. Create new Python script in `spark/analytics/`
2. Import in `run_all.py`
3. Add API endpoint in `src/routes/spark.js`
4. Update frontend to display results

## 🎯 Best Practices

1. **Run jobs during off-peak hours** (scheduler handles this)
2. **Monitor job execution** (check logs)
3. **Keep data fresh** (run jobs daily)
4. **Cache results** (already implemented)
5. **Handle errors gracefully** (fallback to cached data)

## 📚 Additional Resources

- [Apache Spark Documentation](https://spark.apache.org/docs/latest/)
- [PySpark MLlib Guide](https://spark.apache.org/docs/latest/ml-guide.html)
- [ALS Algorithm](https://spark.apache.org/docs/latest/ml-collaborative-filtering.html)

## ✅ Verification Checklist

- [ ] Python 3.8+ installed
- [ ] PySpark installed (`pip install pyspark`)
- [ ] MySQL JDBC driver downloaded
- [ ] MySQL database seeded with data
- [ ] Spark jobs run successfully
- [ ] API endpoints return data
- [ ] Frontend displays analytics
- [ ] Recommendations show on user pages

## 🎉 Success!

Your e-commerce platform now has enterprise-grade analytics and ML capabilities powered by Apache Spark!

- **Admin Dashboard**: View comprehensive analytics
- **User Experience**: Get personalized recommendations
- **Business Intelligence**: Make data-driven decisions
- **Scalability**: Ready for millions of records

---

**Need Help?** Check the troubleshooting section or review the code comments in each Spark job file.
