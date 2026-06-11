# ⚡ Apache Spark Integration - Quick Reference Card

## 🚀 Quick Start (3 Steps)

```bash
# 1. Install dependencies
cd backend/spark
pip install -r requirements.txt

# 2. Download JDBC driver
# Get mysql-connector-j-8.0.33.jar from MySQL website
# Place in backend/spark/ directory

# 3. Run Spark jobs
python run_all.py
```

## 📡 API Endpoints

```typescript
// Analytics
GET /api/spark/sales-analytics
GET /api/spark/product-analytics
GET /api/spark/customer-analytics
GET /api/spark/sales-forecasting
GET /api/spark/dashboard

// Recommendations
GET /api/spark/recommendations
GET /api/spark/recommendations/user/:userId
GET /api/spark/recommendations/product/:productId
GET /api/spark/trending

// Control
POST /api/spark/run-analytics
```

## 💻 Commands

```bash
# Setup
npm run spark:setup          # Install Python deps

# Run Jobs
npm run spark:run            # Run all jobs once
python run_all.py            # Alternative

# Individual Jobs
python analytics/sales_analytics.py
python analytics/product_analytics.py
python analytics/customer_analytics.py
python ml/sales_forecasting.py
python ml/recommendation_system.py

# Scheduler
npm run spark:scheduler      # Auto-run jobs
python scheduler.py          # Alternative
```

## 📁 Key Files

```
backend/spark/
├── config.py                 # Configuration
├── run_all.py                # Run all jobs
├── scheduler.py              # Automated scheduling
├── analytics/                # Analytics jobs
│   ├── sales_analytics.py
│   ├── product_analytics.py
│   └── customer_analytics.py
└── ml/                       # ML jobs
    ├── sales_forecasting.py
    └── recommendation_system.py

backend/src/routes/
└── spark.js                  # API endpoints

frontend/src/
├── pages/
│   └── SparkAnalytics.tsx    # Admin dashboard
└── components/
    └── RecommendationsSection.tsx  # User recommendations
```

## 📊 Output Files

```
backend/spark_output/
├── analytics/
│   ├── sales_analytics.json
│   ├── product_analytics.json
│   ├── customer_analytics.json
│   └── sales_forecasting.json
└── recommendations/
    └── recommendations.json
```

## 🎨 Frontend Integration

### Admin Dashboard

```typescript
import SparkAnalytics from './pages/SparkAnalytics';

// Add to routes
<Route path="/spark-analytics" element={<SparkAnalytics />} />

// Access at: http://localhost:3000/spark-analytics
```

### User Recommendations

```typescript
import RecommendationsSection from './components/RecommendationsSection';

// Use in component
<RecommendationsSection
  userId={currentUserId}
  productId={currentProductId}
  onProductClick={handleProductClick}
  onAddToCart={handleAddToCart}
/>
```

## 🔧 Configuration

### Database (backend/.env)

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=datamart_ecommerce
DB_USER=root
DB_PASSWORD=your_password
```

### Spark (backend/spark/config.py)

```python
SPARK_CONFIG = {
    'spark.executor.memory': '2g',
    'spark.driver.memory': '2g',
    'spark.sql.shuffle.partitions': '10'
}
```

## 📅 Scheduler Settings

```python
# Full analytics: Daily at 2:00 AM
schedule.every().day.at("02:00").do(run_all_analytics)

# Quick analytics: Every 6 hours
schedule.every(6).hours.do(run_quick_analytics)

# Recommendations: Every 4 hours
schedule.every(4).hours.do(run_recommendations_only)
```

## 🐛 Troubleshooting

### Spark Job Fails

```bash
# Check Python version
python --version  # Need 3.8+

# Verify PySpark
python -c "import pyspark; print('OK')"

# Check MySQL connection
python -c "import mysql.connector; print('OK')"
```

### No Data

```bash
# Seed database
cd backend
npm run seed

# Run jobs
npm run spark:run
```

### API Returns 404

```bash
# Check output files exist
dir backend\spark_output\analytics
dir backend\spark_output\recommendations

# Run jobs to generate
cd backend\spark
python run_all.py
```

## 📈 What You Get

### Analytics
- ✅ Sales trends (daily/weekly/monthly)
- ✅ Product performance
- ✅ Customer segmentation (RFM)
- ✅ 30-day sales forecasting

### Recommendations
- ✅ Personalized for each user
- ✅ Similar products
- ✅ Trending products
- ✅ Category-based suggestions

### Dashboard
- ✅ Interactive charts
- ✅ Real-time metrics
- ✅ Beautiful UI
- ✅ Export-ready data

## 🎯 URLs

```
Admin Dashboard:    http://localhost:3000/spark-analytics
API Base:           http://localhost:5000/api/spark
Backend Server:     http://localhost:5000
Frontend:           http://localhost:3000
```

## 📚 Documentation

- **Full Guide**: `SPARK_INTEGRATION_GUIDE.md`
- **Summary**: `SPARK_IMPLEMENTATION_SUMMARY.md`
- **Spark Docs**: `backend/spark/README.md`
- **This Card**: `QUICK_REFERENCE.md`

## ⚡ Pro Tips

1. **Run jobs during off-peak hours** (use scheduler)
2. **Check logs** for errors and progress
3. **Monitor output files** for freshness
4. **Increase memory** for larger datasets
5. **Cache results** for fast API responses

## 🎉 Success Checklist

- [ ] Python dependencies installed
- [ ] JDBC driver downloaded
- [ ] MySQL database seeded
- [ ] Spark jobs run successfully
- [ ] Output files generated
- [ ] API endpoints working
- [ ] Admin dashboard accessible
- [ ] Recommendations showing

---

**Need Help?** Check `SPARK_INTEGRATION_GUIDE.md` for detailed instructions.

**Ready to Go!** 🚀 Your analytics platform is ready to use.
