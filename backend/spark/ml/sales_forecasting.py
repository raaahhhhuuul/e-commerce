"""
Sales Forecasting using Apache Spark MLlib
Predicts future sales per product and category using Linear Regression
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import get_spark_session, read_table, MODELS_DIR, ANALYTICS_DIR
from pyspark.sql.functions import (
    col, sum as _sum, count, avg, dayofyear, year, month, dayofmonth,
    weekofyear, date_format, datediff, current_date, lit, when
)
from pyspark.ml.feature import VectorAssembler, StandardScaler
from pyspark.ml.regression import LinearRegression, RandomForestRegressor
from pyspark.ml.evaluation import RegressionEvaluator
from pyspark.ml import Pipeline
import json
from datetime import datetime, timedelta

def prepare_time_series_features(spark):
    """
    Prepare time series features for forecasting
    """
    print("📊 Preparing time series features...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Join with products
    sales_data = orders_df.join(
        products_df,
        orders_df.product_id == products_df.product_id,
        "inner"
    )
    
    # Extract time features
    features_df = sales_data.withColumn(
        "year", year("order_date")
    ).withColumn(
        "month", month("order_date")
    ).withColumn(
        "day", dayofmonth("order_date")
    ).withColumn(
        "day_of_year", dayofyear("order_date")
    ).withColumn(
        "week_of_year", weekofyear("order_date")
    ).withColumn(
        "day_of_week", date_format("order_date", "u").cast("int")
    ).withColumn(
        "days_since_start", datediff("order_date", lit("2024-01-01"))
    )
    
    return features_df

def forecast_product_sales(spark):
    """
    Forecast sales for each product
    """
    print("🔮 Forecasting product sales...")
    
    features_df = prepare_time_series_features(spark)
    
    # Aggregate daily sales by product
    daily_product_sales = features_df.groupBy(
        "product_id",
        col("name").alias("product_name"),
        "category",
        "year",
        "month",
        "day",
        "day_of_year",
        "week_of_year",
        "day_of_week",
        "days_since_start"
    ).agg(
        _sum("quantity").alias("quantity_sold"),
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count")
    )
    
    # Get unique products
    products = daily_product_sales.select("product_id", "product_name", "category").distinct().collect()
    
    forecasts = []
    
    for product in products[:10]:  # Forecast top 10 products for demo
        product_id = product['product_id']
        product_name = product['product_name']
        category = product['category']
        
        print(f"  Forecasting: {product_name}...")
        
        # Filter data for this product
        product_data = daily_product_sales.filter(col("product_id") == product_id)
        
        if product_data.count() < 5:
            print(f"    ⚠️ Insufficient data, skipping...")
            continue
        
        # Prepare features
        feature_cols = ["month", "day", "day_of_week", "week_of_year", "days_since_start"]
        assembler = VectorAssembler(inputCols=feature_cols, outputCol="raw_features")
        scaler = StandardScaler(inputCol="raw_features", outputCol="features")
        
        # Linear Regression model
        lr = LinearRegression(
            featuresCol="features",
            labelCol="quantity_sold",
            predictionCol="predicted_quantity",
            maxIter=100,
            regParam=0.1
        )
        
        # Create pipeline
        pipeline = Pipeline(stages=[assembler, scaler, lr])
        
        # Train model
        try:
            model = pipeline.fit(product_data)
            
            # Make predictions for next 30 days
            future_dates = []
            base_date = datetime.now()
            
            for i in range(1, 31):
                future_date = base_date + timedelta(days=i)
                future_dates.append({
                    'product_id': product_id,
                    'product_name': product_name,
                    'category': category,
                    'year': future_date.year,
                    'month': future_date.month,
                    'day': future_date.day,
                    'day_of_week': future_date.isoweekday(),
                    'week_of_year': future_date.isocalendar()[1],
                    'days_since_start': (future_date - datetime(2024, 1, 1)).days,
                    'forecast_date': future_date.strftime('%Y-%m-%d')
                })
            
            future_df = spark.createDataFrame(future_dates)
            predictions = model.transform(future_df)
            
            # Calculate average price for revenue forecast
            avg_price = features_df.filter(col("product_id") == product_id) \
                .select(avg("total_price").alias("avg_price")).collect()[0]['avg_price']
            
            # Add revenue forecast
            predictions_with_revenue = predictions.withColumn(
                "predicted_revenue",
                when(col("predicted_quantity") > 0, col("predicted_quantity") * lit(avg_price))
                .otherwise(0)
            )
            
            forecast_data = predictions_with_revenue.select(
                "product_id",
                "product_name",
                "category",
                "forecast_date",
                "predicted_quantity",
                "predicted_revenue"
            ).collect()
            
            forecasts.extend([dict(r.asDict()) for r in forecast_data])
            
            print(f"    ✅ Forecast generated for 30 days")
            
        except Exception as e:
            print(f"    ❌ Error: {str(e)}")
            continue
    
    return forecasts

def forecast_category_sales(spark):
    """
    Forecast sales by category
    """
    print("🏷️ Forecasting category sales...")
    
    features_df = prepare_time_series_features(spark)
    
    # Aggregate daily sales by category
    daily_category_sales = features_df.groupBy(
        "category",
        "year",
        "month",
        "day",
        "day_of_year",
        "week_of_year",
        "day_of_week",
        "days_since_start"
    ).agg(
        _sum("quantity").alias("quantity_sold"),
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count")
    )
    
    # Get unique categories
    categories = daily_category_sales.select("category").distinct().collect()
    
    forecasts = []
    
    for cat in categories:
        category = cat['category']
        print(f"  Forecasting: {category}...")
        
        # Filter data for this category
        category_data = daily_category_sales.filter(col("category") == category)
        
        if category_data.count() < 5:
            print(f"    ⚠️ Insufficient data, skipping...")
            continue
        
        # Prepare features
        feature_cols = ["month", "day", "day_of_week", "week_of_year", "days_since_start"]
        assembler = VectorAssembler(inputCols=feature_cols, outputCol="raw_features")
        scaler = StandardScaler(inputCol="raw_features", outputCol="features")
        
        # Linear Regression model
        lr = LinearRegression(
            featuresCol="features",
            labelCol="revenue",
            predictionCol="predicted_revenue",
            maxIter=100,
            regParam=0.1
        )
        
        # Create pipeline
        pipeline = Pipeline(stages=[assembler, scaler, lr])
        
        # Train model
        try:
            model = pipeline.fit(category_data)
            
            # Make predictions for next 30 days
            future_dates = []
            base_date = datetime.now()
            
            for i in range(1, 31):
                future_date = base_date + timedelta(days=i)
                future_dates.append({
                    'category': category,
                    'year': future_date.year,
                    'month': future_date.month,
                    'day': future_date.day,
                    'day_of_week': future_date.isoweekday(),
                    'week_of_year': future_date.isocalendar()[1],
                    'days_since_start': (future_date - datetime(2024, 1, 1)).days,
                    'forecast_date': future_date.strftime('%Y-%m-%d')
                })
            
            future_df = spark.createDataFrame(future_dates)
            predictions = model.transform(future_df)
            
            forecast_data = predictions.select(
                "category",
                "forecast_date",
                "predicted_revenue"
            ).collect()
            
            forecasts.extend([dict(r.asDict()) for r in forecast_data])
            
            print(f"    ✅ Forecast generated for 30 days")
            
        except Exception as e:
            print(f"    ❌ Error: {str(e)}")
            continue
    
    return forecasts

def calculate_forecast_accuracy(spark):
    """
    Calculate forecast accuracy metrics
    """
    print("📈 Calculating forecast accuracy...")
    
    features_df = prepare_time_series_features(spark)
    
    # Use last 7 days as test set
    test_cutoff = (datetime.now() - timedelta(days=7)).strftime('%Y-%m-%d')
    
    train_data = features_df.filter(col("order_date") < lit(test_cutoff))
    test_data = features_df.filter(col("order_date") >= lit(test_cutoff))
    
    if train_data.count() < 10 or test_data.count() < 1:
        return {"message": "Insufficient data for accuracy calculation"}
    
    # Aggregate for testing
    train_agg = train_data.groupBy("product_id", "month", "day_of_week").agg(
        avg("quantity").alias("quantity_sold")
    )
    
    test_agg = test_data.groupBy("product_id", "month", "day_of_week").agg(
        avg("quantity").alias("actual_quantity")
    )
    
    # Simple average-based forecast for accuracy testing
    joined = test_agg.join(
        train_agg,
        ["product_id", "month", "day_of_week"],
        "inner"
    )
    
    if joined.count() > 0:
        evaluator = RegressionEvaluator(
            labelCol="actual_quantity",
            predictionCol="quantity_sold",
            metricName="rmse"
        )
        
        rmse = evaluator.evaluate(joined)
        mae = evaluator.setMetricName("mae").evaluate(joined)
        r2 = evaluator.setMetricName("r2").evaluate(joined)
        
        return {
            "rmse": float(rmse),
            "mae": float(mae),
            "r2": float(r2),
            "accuracy_percentage": float(max(0, (1 - mae / joined.agg(avg("actual_quantity")).collect()[0][0]) * 100))
        }
    
    return {"message": "Unable to calculate accuracy"}

def run_sales_forecasting():
    """
    Main function to run sales forecasting
    """
    print("\n🚀 Starting Sales Forecasting Job...")
    print("=" * 60)
    
    spark = get_spark_session("Sales-Forecasting")
    
    try:
        # Run forecasting
        product_forecasts = forecast_product_sales(spark)
        category_forecasts = forecast_category_sales(spark)
        accuracy = calculate_forecast_accuracy(spark)
        
        # Prepare results
        results = {
            'generated_at': datetime.now().isoformat(),
            'forecast_period': '30 days',
            'product_forecasts': product_forecasts,
            'category_forecasts': category_forecasts,
            'accuracy_metrics': accuracy
        }
        
        # Save results
        output_file = os.path.join(ANALYTICS_DIR, 'sales_forecasting.json')
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print(f"\n✅ Sales forecasting completed successfully!")
        print(f"📁 Results saved to: {output_file}")
        print(f"🔮 Products forecasted: {len(set([f['product_id'] for f in product_forecasts]))}")
        print(f"🏷️ Categories forecasted: {len(set([f['category'] for f in category_forecasts]))}")
        
        if 'accuracy_percentage' in accuracy:
            print(f"📊 Forecast Accuracy: {accuracy['accuracy_percentage']:.2f}%")
        
        return results
        
    except Exception as e:
        print(f"\n❌ Error in sales forecasting: {str(e)}")
        import traceback
        traceback.print_exc()
        raise
    finally:
        spark.stop()

if __name__ == "__main__":
    run_sales_forecasting()
