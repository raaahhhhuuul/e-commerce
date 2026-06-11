# ⚡ Apache Spark Analytics & ML for DataMart

Enterprise-grade analytics and machine learning powered by Apache Spark MLlib.

## 🎯 Features

### Analytics Jobs

1. **Sales Analytics** (`analytics/sales_analytics.py`)
   - Daily/weekly/monthly revenue trends
   - Growth rate calculations
   - Revenue by status and payment method
   - Hourly sales patterns

2. **Product Analytics** (`analytics/product_analytics.py`)
   - Best/worst performing products
   - Category performance analysis
   - Inventory insights (low stock, turnover)
   - Trending products detection

3. **Customer Analytics** (`analytics/customer_analytics.py`)
   - Top customers by revenue/frequency
   - RFM segmentation (8 segments)
   - Purchase frequency analysis
   - Geographic insights

### Machine Learning Jobs

4. **Sales Forecasting** (`ml/sales_forecasting.py`)
   - 30-day predictions per product
   - Category-level forecasting
   - Linear regression models
   - Accuracy metrics (RMSE, MAE, R²)

5. **Recommendation System** (`ml/recommendation_system.py`)
   - Collaborative filtering (ALS algorithm)
   - Personalized recommendations
   - Similar product suggestions
   - Trending products

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

Or use npm script:

```bash
npm run spark:setup
```

### 2. Download JDBC Driver

Download `mysql-connector-j-8.0.33.jar` from:
https://dev.mysql.com/downloads/connector/j/

Place in this directory (`backend/spark/`).

### 3. Run All Jobs

```bash
python run_all.py
```

Or use npm script:

```bash
npm run spark:run
```

### 4. Start Scheduler (Optional)

```bash
python scheduler.py
```

Or use npm script:

```bash
npm run spark:scheduler
```

## 📊 Output

All results are saved as JSON files in `../spark_output/`:

```
spark_output/
├── analytics/
│   ├── sales_analytics.json
│   ├── product_analytics.json
│   ├── customer_analytics.json
│   └── sales_forecasting.json
├── recommendations/
│   └── recommendations.json
└── models/
    └── als_recommendation_model/
```

## 🔧 Configuration

Edit `config.py` to customize:

- Database connection
- Spark settings (memory, partitions)
- Output directories
- Model parameters

## 📝 Individual Job Usage

### Sales Analytics

```bash
python analytics/sales_analytics.py
```

Output: `../spark_output/analytics/sales_analytics.json`

### Product Analytics

```bash
python analytics/product_analytics.py
```

Output: `../spark_output/analytics/product_analytics.json`

### Customer Analytics

```bash
python analytics/customer_analytics.py
```

Output: `../spark_output/analytics/customer_analytics.json`

### Sales Forecasting

```bash
python ml/sales_forecasting.py
```

Output: `../spark_output/analytics/sales_forecasting.json`

### Recommendation System

```bash
python ml/recommendation_system.py
```

Output: `../spark_output/recommendations/recommendations.json`

## 🤖 ML Models

### Sales Forecasting

- **Algorithm**: Linear Regression
- **Features**: Month, day, day of week, week of year, days since start
- **Target**: Quantity sold, Revenue
- **Evaluation**: RMSE, MAE, R²

### Recommendation System

- **Algorithm**: ALS (Alternating Least Squares)
- **Type**: Collaborative Filtering
- **Implicit Ratings**: Based on purchase frequency and quantity
- **Evaluation**: RMSE on test set

## 📅 Scheduler

The scheduler runs jobs automatically:

- **Full Analytics**: Daily at 2:00 AM
- **Quick Analytics**: Every 6 hours
- **Recommendations**: Every 4 hours

Customize in `scheduler.py`.

## 🔍 Troubleshooting

### Import Error

```bash
# Ensure PySpark is installed
pip install pyspark==3.5.0
```

### JDBC Connection Error

- Download MySQL JDBC driver
- Place in `backend/spark/` directory
- Check MySQL is running
- Verify credentials in `../.env`

### No Data

```bash
# Seed database first
cd ..
npm run seed
```

### Permission Error

```bash
# On Windows, run as administrator
# On Linux/Mac, check file permissions
chmod +x *.py
```

## 📈 Performance Tips

1. **Increase Memory**: Edit `config.py` → `SPARK_CONFIG`
2. **Adjust Partitions**: Increase for larger datasets
3. **Use Parquet**: For better performance (optional)
4. **Cache DataFrames**: For repeated operations

## 🎓 Learning Resources

- [Apache Spark Documentation](https://spark.apache.org/docs/latest/)
- [PySpark API Reference](https://spark.apache.org/docs/latest/api/python/)
- [MLlib Guide](https://spark.apache.org/docs/latest/ml-guide.html)
- [ALS Algorithm](https://spark.apache.org/docs/latest/ml-collaborative-filtering.html)

## 📦 Dependencies

- `pyspark==3.5.0` - Apache Spark
- `mysql-connector-python==8.2.0` - MySQL connectivity
- `schedule==1.2.0` - Job scheduling
- `numpy==1.24.3` - Numerical computing
- `pandas==2.0.3` - Data manipulation

## 🔐 Security

- All jobs run server-side
- No direct database access from frontend
- Results cached as JSON
- Can add authentication to API endpoints

## ✅ Verification

After running jobs, check:

```bash
# Check output files exist
ls ../spark_output/analytics/
ls ../spark_output/recommendations/

# View sales analytics
cat ../spark_output/analytics/sales_analytics.json

# View recommendations
cat ../spark_output/recommendations/recommendations.json
```

## 🆘 Support

For issues:

1. Check logs in console output
2. Verify MySQL connection
3. Ensure data exists in database
4. Review error messages carefully

## 📄 License

MIT License - Part of DataMart E-commerce Platform

---

**Happy Analytics! 📊⚡**
