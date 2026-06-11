"""
Customer Insights Analytics using Apache Spark
Analyzes top customers, segmentation, purchase frequency, and behavior patterns
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import get_spark_session, read_table, ANALYTICS_DIR
from pyspark.sql.functions import (
    col, sum as _sum, count, avg, max as _max, min as _min,
    round as _round, desc, asc, when, datediff, current_date,
    countDistinct, first, last
)
from pyspark.sql.window import Window
import json
from datetime import datetime

def analyze_top_customers(spark):
    """
    Identify and analyze top customers by various metrics
    """
    print("👥 Analyzing top customers...")
    
    orders_df = read_table(spark, "orders")
    users_df = read_table(spark, "users")
    
    # Customer metrics
    customer_metrics = orders_df.join(
        users_df,
        orders_df.user_id == users_df.user_id,
        "inner"
    ).groupBy(
        users_df.user_id,
        users_df.name,
        users_df.email,
        users_df.city,
        users_df.state
    ).agg(
        _sum(orders_df.total_price).alias("total_spent"),
        count(orders_df.order_id).alias("order_count"),
        avg(orders_df.total_price).alias("avg_order_value"),
        _max(orders_df.order_date).alias("last_order_date"),
        _min(orders_df.order_date).alias("first_order_date"),
        countDistinct(orders_df.product_id).alias("unique_products")
    ).withColumn(
        "days_since_last_order",
        datediff(current_date(), col("last_order_date"))
    ).withColumn(
        "customer_lifetime_days",
        datediff(col("last_order_date"), col("first_order_date"))
    )
    
    # Top by revenue
    top_by_revenue = customer_metrics.orderBy(desc("total_spent")).limit(20)
    
    # Top by order frequency
    top_by_frequency = customer_metrics.orderBy(desc("order_count")).limit(20)
    
    # High value customers (high spend, high frequency)
    high_value = customer_metrics.filter(
        (col("total_spent") > customer_metrics.agg(avg("total_spent")).collect()[0][0]) &
        (col("order_count") > customer_metrics.agg(avg("order_count")).collect()[0][0])
    ).orderBy(desc("total_spent"))
    
    return {
        'all_customers': customer_metrics.collect(),
        'top_by_revenue': top_by_revenue.collect(),
        'top_by_frequency': top_by_frequency.collect(),
        'high_value': high_value.collect()
    }

def segment_customers(spark):
    """
    Segment customers using RFM (Recency, Frequency, Monetary) analysis
    """
    print("🎯 Segmenting customers (RFM Analysis)...")
    
    orders_df = read_table(spark, "orders")
    users_df = read_table(spark, "users")
    
    # Calculate RFM metrics
    rfm = orders_df.join(
        users_df,
        orders_df.user_id == users_df.user_id,
        "inner"
    ).groupBy(
        users_df.user_id,
        users_df.name,
        users_df.email
    ).agg(
        datediff(current_date(), _max(orders_df.order_date)).alias("recency"),
        count(orders_df.order_id).alias("frequency"),
        _sum(orders_df.total_price).alias("monetary")
    )
    
    # Calculate percentiles for scoring
    recency_percentiles = rfm.approxQuantile("recency", [0.25, 0.5, 0.75], 0.01)
    frequency_percentiles = rfm.approxQuantile("frequency", [0.25, 0.5, 0.75], 0.01)
    monetary_percentiles = rfm.approxQuantile("monetary", [0.25, 0.5, 0.75], 0.01)
    
    # Score RFM (1-4, where 4 is best)
    rfm_scored = rfm.withColumn(
        "r_score",
        when(col("recency") <= recency_percentiles[0], 4)
        .when(col("recency") <= recency_percentiles[1], 3)
        .when(col("recency") <= recency_percentiles[2], 2)
        .otherwise(1)
    ).withColumn(
        "f_score",
        when(col("frequency") >= frequency_percentiles[2], 4)
        .when(col("frequency") >= frequency_percentiles[1], 3)
        .when(col("frequency") >= frequency_percentiles[0], 2)
        .otherwise(1)
    ).withColumn(
        "m_score",
        when(col("monetary") >= monetary_percentiles[2], 4)
        .when(col("monetary") >= monetary_percentiles[1], 3)
        .when(col("monetary") >= monetary_percentiles[0], 2)
        .otherwise(1)
    ).withColumn(
        "rfm_score",
        col("r_score") + col("f_score") + col("m_score")
    )
    
    # Segment customers
    segmented = rfm_scored.withColumn(
        "segment",
        when((col("r_score") >= 3) & (col("f_score") >= 3) & (col("m_score") >= 3), "Champions")
        .when((col("r_score") >= 3) & (col("f_score") >= 2), "Loyal Customers")
        .when((col("r_score") >= 3) & (col("m_score") >= 3), "Big Spenders")
        .when((col("r_score") >= 3), "Recent Customers")
        .when((col("f_score") >= 3) & (col("m_score") >= 3), "High Value")
        .when((col("r_score") <= 2) & (col("f_score") >= 2), "At Risk")
        .when((col("r_score") <= 2) & (col("f_score") <= 2), "Lost Customers")
        .otherwise("Potential Loyalists")
    )
    
    # Count by segment
    segment_counts = segmented.groupBy("segment").agg(
        count("user_id").alias("customer_count"),
        avg("monetary").alias("avg_monetary"),
        avg("frequency").alias("avg_frequency"),
        avg("recency").alias("avg_recency")
    ).orderBy(desc("customer_count"))
    
    return {
        'segmented_customers': segmented.collect(),
        'segment_summary': segment_counts.collect()
    }

def analyze_purchase_frequency(spark):
    """
    Analyze customer purchase frequency patterns
    """
    print("📅 Analyzing purchase frequency...")
    
    orders_df = read_table(spark, "orders")
    users_df = read_table(spark, "users")
    
    # Calculate days between purchases
    window_spec = Window.partitionBy("user_id").orderBy("order_date")
    
    purchase_intervals = orders_df.withColumn(
        "prev_order_date",
        lag("order_date").over(window_spec)
    ).withColumn(
        "days_between_orders",
        when(col("prev_order_date").isNotNull(),
             datediff(col("order_date"), col("prev_order_date"))
        )
    ).filter(col("days_between_orders").isNotNull())
    
    # Average frequency by customer
    customer_frequency = purchase_intervals.groupBy("user_id").agg(
        avg("days_between_orders").alias("avg_days_between_orders"),
        count("order_id").alias("order_count")
    ).join(
        users_df.select("user_id", "name", "email"),
        "user_id",
        "inner"
    )
    
    # Overall frequency distribution
    frequency_distribution = customer_frequency.withColumn(
        "frequency_category",
        when(col("avg_days_between_orders") <= 7, "Weekly")
        .when(col("avg_days_between_orders") <= 14, "Bi-Weekly")
        .when(col("avg_days_between_orders") <= 30, "Monthly")
        .otherwise("Occasional")
    ).groupBy("frequency_category").agg(
        count("user_id").alias("customer_count"),
        avg("avg_days_between_orders").alias("avg_interval")
    )
    
    return {
        'customer_frequency': customer_frequency.collect(),
        'frequency_distribution': frequency_distribution.collect()
    }

def analyze_customer_behavior(spark):
    """
    Analyze customer behavior patterns
    """
    print("🔍 Analyzing customer behavior...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    users_df = read_table(spark, "users")
    
    # Favorite categories by customer
    customer_categories = orders_df.join(
        products_df,
        orders_df.product_id == products_df.product_id,
        "inner"
    ).groupBy(
        orders_df.user_id,
        products_df.category
    ).agg(
        count(orders_df.order_id).alias("order_count"),
        _sum(orders_df.total_price).alias("total_spent")
    )
    
    # Top category per customer
    window_spec = Window.partitionBy("user_id").orderBy(desc("order_count"))
    top_category_per_customer = customer_categories.withColumn(
        "rank",
        row_number().over(window_spec)
    ).filter(col("rank") == 1).join(
        users_df.select("user_id", "name", "email"),
        "user_id",
        "inner"
    )
    
    # Payment method preferences
    payment_preferences = orders_df.groupBy(
        "user_id",
        "payment_method"
    ).agg(
        count("order_id").alias("usage_count")
    )
    
    window_spec2 = Window.partitionBy("user_id").orderBy(desc("usage_count"))
    preferred_payment = payment_preferences.withColumn(
        "rank",
        row_number().over(window_spec2)
    ).filter(col("rank") == 1).join(
        users_df.select("user_id", "name", "email"),
        "user_id",
        "inner"
    )
    
    # Order status patterns
    status_patterns = orders_df.groupBy("user_id", "status").agg(
        count("order_id").alias("status_count")
    ).groupBy("user_id").pivot("status").sum("status_count").fillna(0)
    
    return {
        'favorite_categories': top_category_per_customer.collect(),
        'payment_preferences': preferred_payment.collect(),
        'status_patterns': status_patterns.collect()
    }

def analyze_geographic_insights(spark):
    """
    Analyze customer distribution and performance by geography
    """
    print("🗺️ Analyzing geographic insights...")
    
    orders_df = read_table(spark, "orders")
    users_df = read_table(spark, "users")
    
    # Performance by city
    city_performance = orders_df.join(
        users_df,
        orders_df.user_id == users_df.user_id,
        "inner"
    ).groupBy(
        users_df.city,
        users_df.state
    ).agg(
        count(users_df.user_id.distinct()).alias("customer_count"),
        _sum(orders_df.total_price).alias("total_revenue"),
        count(orders_df.order_id).alias("order_count"),
        avg(orders_df.total_price).alias("avg_order_value")
    ).orderBy(desc("total_revenue"))
    
    # Performance by state
    state_performance = orders_df.join(
        users_df,
        orders_df.user_id == users_df.user_id,
        "inner"
    ).groupBy(
        users_df.state
    ).agg(
        count(users_df.user_id.distinct()).alias("customer_count"),
        _sum(orders_df.total_price).alias("total_revenue"),
        count(orders_df.order_id).alias("order_count"),
        avg(orders_df.total_price).alias("avg_order_value")
    ).orderBy(desc("total_revenue"))
    
    return {
        'by_city': city_performance.collect(),
        'by_state': state_performance.collect()
    }

def run_customer_analytics():
    """
    Main function to run all customer analytics
    """
    print("\n🚀 Starting Customer Analytics Job...")
    print("=" * 60)
    
    spark = get_spark_session("Customer-Analytics")
    
    try:
        # Import row_number for behavior analysis
        from pyspark.sql.functions import row_number
        globals()['row_number'] = row_number
        
        # Run all analytics
        top_customers = analyze_top_customers(spark)
        segments = segment_customers(spark)
        frequency = analyze_purchase_frequency(spark)
        behavior = analyze_customer_behavior(spark)
        geography = analyze_geographic_insights(spark)
        
        # Prepare results
        results = {
            'generated_at': datetime.now().isoformat(),
            'top_customers': {
                'by_revenue': [dict(r.asDict()) for r in top_customers['top_by_revenue']],
                'by_frequency': [dict(r.asDict()) for r in top_customers['top_by_frequency']],
                'high_value': [dict(r.asDict()) for r in top_customers['high_value']]
            },
            'segmentation': {
                'customers': [dict(r.asDict()) for r in segments['segmented_customers']],
                'summary': [dict(r.asDict()) for r in segments['segment_summary']]
            },
            'purchase_frequency': {
                'by_customer': [dict(r.asDict()) for r in frequency['customer_frequency']],
                'distribution': [dict(r.asDict()) for r in frequency['frequency_distribution']]
            },
            'behavior': {
                'favorite_categories': [dict(r.asDict()) for r in behavior['favorite_categories']],
                'payment_preferences': [dict(r.asDict()) for r in behavior['payment_preferences']]
            },
            'geography': {
                'by_city': [dict(r.asDict()) for r in geography['by_city']],
                'by_state': [dict(r.asDict()) for r in geography['by_state']]
            }
        }
        
        # Save results
        output_file = os.path.join(ANALYTICS_DIR, 'customer_analytics.json')
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print(f"\n✅ Customer analytics completed successfully!")
        print(f"📁 Results saved to: {output_file}")
        print(f"👥 Total Customers Analyzed: {len(top_customers['all_customers'])}")
        print(f"🎯 Customer Segments: {len(segments['segment_summary'])}")
        
        return results
        
    except Exception as e:
        print(f"\n❌ Error in customer analytics: {str(e)}")
        import traceback
        traceback.print_exc()
        raise
    finally:
        spark.stop()

if __name__ == "__main__":
    run_customer_analytics()
