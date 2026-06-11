"""
Sales & Revenue Analytics using Apache Spark
Analyzes daily/weekly/monthly trends, revenue patterns, and growth metrics
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import get_spark_session, read_table, ANALYTICS_DIR
from pyspark.sql.functions import (
    col, sum as _sum, count, avg, max as _max, min as _min,
    date_format, year, month, dayofmonth, weekofyear,
    lag, round as _round, when, datediff, current_date
)
from pyspark.sql.window import Window
import json
from datetime import datetime

def analyze_sales_trends(spark):
    """
    Analyze sales trends by day, week, and month
    """
    print("📊 Analyzing sales trends...")
    
    # Read orders data
    orders_df = read_table(spark, "orders")
    
    # Daily sales
    daily_sales = orders_df.groupBy(
        date_format(col("order_date"), "yyyy-MM-dd").alias("date")
    ).agg(
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count"),
        avg("total_price").alias("avg_order_value")
    ).orderBy("date")
    
    # Weekly sales
    weekly_sales = orders_df.groupBy(
        year("order_date").alias("year"),
        weekofyear("order_date").alias("week")
    ).agg(
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count"),
        avg("total_price").alias("avg_order_value")
    ).orderBy("year", "week")
    
    # Monthly sales
    monthly_sales = orders_df.groupBy(
        year("order_date").alias("year"),
        month("order_date").alias("month")
    ).agg(
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count"),
        avg("total_price").alias("avg_order_value")
    ).orderBy("year", "month")
    
    # Calculate growth rates
    window_spec = Window.orderBy("date")
    daily_with_growth = daily_sales.withColumn(
        "prev_revenue",
        lag("revenue").over(window_spec)
    ).withColumn(
        "growth_rate",
        when(col("prev_revenue").isNotNull(),
             _round(((col("revenue") - col("prev_revenue")) / col("prev_revenue")) * 100, 2)
        ).otherwise(0)
    )
    
    return {
        'daily': daily_with_growth.collect(),
        'weekly': weekly_sales.collect(),
        'monthly': monthly_sales.collect()
    }

def analyze_revenue_metrics(spark):
    """
    Calculate key revenue metrics and KPIs
    """
    print("💰 Calculating revenue metrics...")
    
    orders_df = read_table(spark, "orders")
    
    # Overall metrics
    total_metrics = orders_df.agg(
        _sum("total_price").alias("total_revenue"),
        count("order_id").alias("total_orders"),
        avg("total_price").alias("avg_order_value"),
        _max("total_price").alias("max_order_value"),
        _min("total_price").alias("min_order_value")
    ).collect()[0]
    
    # Revenue by status
    revenue_by_status = orders_df.groupBy("status").agg(
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count")
    ).collect()
    
    # Revenue by payment method
    revenue_by_payment = orders_df.groupBy("payment_method").agg(
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count")
    ).collect()
    
    # Recent 30 days performance
    recent_orders = orders_df.filter(
        datediff(current_date(), col("order_date")) <= 30
    )
    
    recent_metrics = recent_orders.agg(
        _sum("total_price").alias("revenue_30d"),
        count("order_id").alias("orders_30d"),
        avg("total_price").alias("avg_order_value_30d")
    ).collect()[0]
    
    return {
        'total': {
            'revenue': float(total_metrics['total_revenue'] or 0),
            'orders': int(total_metrics['total_orders'] or 0),
            'avg_order_value': float(total_metrics['avg_order_value'] or 0),
            'max_order_value': float(total_metrics['max_order_value'] or 0),
            'min_order_value': float(total_metrics['min_order_value'] or 0)
        },
        'by_status': [{'status': r['status'], 'revenue': float(r['revenue']), 'orders': int(r['order_count'])} for r in revenue_by_status],
        'by_payment': [{'method': r['payment_method'], 'revenue': float(r['revenue']), 'orders': int(r['order_count'])} for r in revenue_by_payment],
        'recent_30d': {
            'revenue': float(recent_metrics['revenue_30d'] or 0),
            'orders': int(recent_metrics['orders_30d'] or 0),
            'avg_order_value': float(recent_metrics['avg_order_value_30d'] or 0)
        }
    }

def analyze_hourly_patterns(spark):
    """
    Analyze sales patterns by hour of day
    """
    print("⏰ Analyzing hourly patterns...")
    
    orders_df = read_table(spark, "orders")
    
    hourly_sales = orders_df.groupBy(
        date_format(col("order_date"), "HH").alias("hour")
    ).agg(
        _sum("total_price").alias("revenue"),
        count("order_id").alias("order_count"),
        avg("total_price").alias("avg_order_value")
    ).orderBy("hour")
    
    return hourly_sales.collect()

def run_sales_analytics():
    """
    Main function to run all sales analytics
    """
    print("\n🚀 Starting Sales Analytics Job...")
    print("=" * 60)
    
    spark = get_spark_session("Sales-Analytics")
    
    try:
        # Run all analytics
        trends = analyze_sales_trends(spark)
        metrics = analyze_revenue_metrics(spark)
        hourly = analyze_hourly_patterns(spark)
        
        # Prepare results
        results = {
            'generated_at': datetime.now().isoformat(),
            'trends': {
                'daily': [dict(r.asDict()) for r in trends['daily']],
                'weekly': [dict(r.asDict()) for r in trends['weekly']],
                'monthly': [dict(r.asDict()) for r in trends['monthly']]
            },
            'metrics': metrics,
            'hourly_patterns': [dict(r.asDict()) for r in hourly]
        }
        
        # Save results
        output_file = os.path.join(ANALYTICS_DIR, 'sales_analytics.json')
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print(f"\n✅ Sales analytics completed successfully!")
        print(f"📁 Results saved to: {output_file}")
        print(f"📊 Total Revenue: ${metrics['total']['revenue']:,.2f}")
        print(f"📦 Total Orders: {metrics['total']['orders']:,}")
        print(f"💵 Avg Order Value: ${metrics['total']['avg_order_value']:,.2f}")
        
        return results
        
    except Exception as e:
        print(f"\n❌ Error in sales analytics: {str(e)}")
        raise
    finally:
        spark.stop()

if __name__ == "__main__":
    run_sales_analytics()
