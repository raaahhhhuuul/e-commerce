"""
Product Performance Analytics using Apache Spark
Analyzes best/worst performing products, trends, and inventory insights
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import get_spark_session, read_table, ANALYTICS_DIR
from pyspark.sql.functions import (
    col, sum as _sum, count, avg, max as _max, min as _min,
    round as _round, desc, asc, when, datediff, current_date
)
import json
from datetime import datetime

def analyze_product_performance(spark):
    """
    Analyze overall product performance metrics
    """
    print("📦 Analyzing product performance...")
    
    # Read data
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Join orders with products
    product_sales = orders_df.join(
        products_df,
        orders_df.product_id == products_df.product_id,
        "inner"
    )
    
    # Calculate product metrics
    product_metrics = product_sales.groupBy(
        products_df.product_id,
        products_df.name,
        products_df.category,
        products_df.price,
        products_df.stock
    ).agg(
        _sum(orders_df.total_price).alias("total_revenue"),
        _sum(orders_df.quantity).alias("total_quantity_sold"),
        count(orders_df.order_id).alias("order_count"),
        avg(orders_df.quantity).alias("avg_quantity_per_order")
    ).withColumn(
        "revenue_per_unit",
        _round(col("total_revenue") / col("total_quantity_sold"), 2)
    )
    
    # Best performing products
    best_products = product_metrics.orderBy(desc("total_revenue")).limit(10)
    
    # Worst performing products
    worst_products = product_metrics.orderBy(asc("total_revenue")).limit(10)
    
    # Products by order frequency
    most_ordered = product_metrics.orderBy(desc("order_count")).limit(10)
    
    return {
        'all_products': product_metrics.collect(),
        'best_performers': best_products.collect(),
        'worst_performers': worst_products.collect(),
        'most_ordered': most_ordered.collect()
    }

def analyze_category_performance(spark):
    """
    Analyze performance by product category
    """
    print("🏷️ Analyzing category performance...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Join and group by category
    category_performance = orders_df.join(
        products_df,
        orders_df.product_id == products_df.product_id,
        "inner"
    ).groupBy(
        products_df.category
    ).agg(
        _sum(orders_df.total_price).alias("total_revenue"),
        _sum(orders_df.quantity).alias("total_quantity_sold"),
        count(orders_df.order_id).alias("order_count"),
        avg(orders_df.total_price).alias("avg_order_value"),
        count(products_df.product_id.distinct()).alias("product_count")
    ).withColumn(
        "revenue_per_product",
        _round(col("total_revenue") / col("product_count"), 2)
    ).orderBy(desc("total_revenue"))
    
    return category_performance.collect()

def analyze_inventory_insights(spark):
    """
    Analyze inventory levels and stock performance
    """
    print("📊 Analyzing inventory insights...")
    
    products_df = read_table(spark, "products")
    orders_df = read_table(spark, "orders")
    
    # Calculate stock turnover
    product_sales = orders_df.groupBy("product_id").agg(
        _sum("quantity").alias("total_sold")
    )
    
    inventory_analysis = products_df.join(
        product_sales,
        products_df.product_id == product_sales.product_id,
        "left"
    ).select(
        products_df.product_id,
        products_df.name,
        products_df.category,
        products_df.stock,
        products_df.price,
        when(product_sales.total_sold.isNull(), 0).otherwise(product_sales.total_sold).alias("total_sold")
    ).withColumn(
        "stock_status",
        when(col("stock") < 10, "Low Stock")
        .when(col("stock") < 30, "Medium Stock")
        .otherwise("High Stock")
    ).withColumn(
        "turnover_rate",
        when(col("stock") > 0,
             _round((col("total_sold") / col("stock")) * 100, 2)
        ).otherwise(0)
    )
    
    # Low stock products
    low_stock = inventory_analysis.filter(col("stock") < 20).orderBy("stock")
    
    # High turnover products
    high_turnover = inventory_analysis.orderBy(desc("turnover_rate")).limit(10)
    
    # Overstocked products (high stock, low sales)
    overstocked = inventory_analysis.filter(
        (col("stock") > 50) & (col("total_sold") < 10)
    ).orderBy(desc("stock"))
    
    return {
        'all_inventory': inventory_analysis.collect(),
        'low_stock': low_stock.collect(),
        'high_turnover': high_turnover.collect(),
        'overstocked': overstocked.collect()
    }

def analyze_price_performance(spark):
    """
    Analyze product performance by price range
    """
    print("💰 Analyzing price performance...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Join and categorize by price
    price_analysis = orders_df.join(
        products_df,
        orders_df.product_id == products_df.product_id,
        "inner"
    ).withColumn(
        "price_range",
        when(products_df.price < 50, "Under $50")
        .when(products_df.price < 100, "$50-$100")
        .when(products_df.price < 200, "$100-$200")
        .otherwise("Over $200")
    ).groupBy("price_range").agg(
        _sum(orders_df.total_price).alias("total_revenue"),
        count(orders_df.order_id).alias("order_count"),
        avg(orders_df.total_price).alias("avg_order_value")
    ).orderBy("price_range")
    
    return price_analysis.collect()

def analyze_trending_products(spark):
    """
    Identify trending products based on recent sales
    """
    print("📈 Analyzing trending products...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Recent 7 days
    recent_orders = orders_df.filter(
        datediff(current_date(), col("order_date")) <= 7
    )
    
    # Previous 7 days
    previous_orders = orders_df.filter(
        (datediff(current_date(), col("order_date")) > 7) &
        (datediff(current_date(), col("order_date")) <= 14)
    )
    
    # Recent sales
    recent_sales = recent_orders.groupBy("product_id").agg(
        _sum("quantity").alias("recent_quantity"),
        _sum("total_price").alias("recent_revenue")
    )
    
    # Previous sales
    previous_sales = previous_orders.groupBy("product_id").agg(
        _sum("quantity").alias("previous_quantity"),
        _sum("total_price").alias("previous_revenue")
    )
    
    # Calculate trend
    trending = products_df.join(
        recent_sales,
        products_df.product_id == recent_sales.product_id,
        "left"
    ).join(
        previous_sales,
        products_df.product_id == previous_sales.product_id,
        "left"
    ).select(
        products_df.product_id,
        products_df.name,
        products_df.category,
        when(recent_sales.recent_quantity.isNull(), 0).otherwise(recent_sales.recent_quantity).alias("recent_sales"),
        when(previous_sales.previous_quantity.isNull(), 0).otherwise(previous_sales.previous_quantity).alias("previous_sales")
    ).withColumn(
        "trend_percentage",
        when(col("previous_sales") > 0,
             _round(((col("recent_sales") - col("previous_sales")) / col("previous_sales")) * 100, 2)
        ).otherwise(100)
    ).withColumn(
        "trend_status",
        when(col("trend_percentage") > 20, "Hot 🔥")
        .when(col("trend_percentage") > 0, "Rising 📈")
        .when(col("trend_percentage") < -20, "Declining 📉")
        .otherwise("Stable ➡️")
    ).orderBy(desc("trend_percentage"))
    
    return trending.limit(20).collect()

def run_product_analytics():
    """
    Main function to run all product analytics
    """
    print("\n🚀 Starting Product Analytics Job...")
    print("=" * 60)
    
    spark = get_spark_session("Product-Analytics")
    
    try:
        # Run all analytics
        performance = analyze_product_performance(spark)
        categories = analyze_category_performance(spark)
        inventory = analyze_inventory_insights(spark)
        price_perf = analyze_price_performance(spark)
        trending = analyze_trending_products(spark)
        
        # Prepare results
        results = {
            'generated_at': datetime.now().isoformat(),
            'performance': {
                'all_products': [dict(r.asDict()) for r in performance['all_products']],
                'best_performers': [dict(r.asDict()) for r in performance['best_performers']],
                'worst_performers': [dict(r.asDict()) for r in performance['worst_performers']],
                'most_ordered': [dict(r.asDict()) for r in performance['most_ordered']]
            },
            'categories': [dict(r.asDict()) for r in categories],
            'inventory': {
                'all': [dict(r.asDict()) for r in inventory['all_inventory']],
                'low_stock': [dict(r.asDict()) for r in inventory['low_stock']],
                'high_turnover': [dict(r.asDict()) for r in inventory['high_turnover']],
                'overstocked': [dict(r.asDict()) for r in inventory['overstocked']]
            },
            'price_performance': [dict(r.asDict()) for r in price_perf],
            'trending': [dict(r.asDict()) for r in trending]
        }
        
        # Save results
        output_file = os.path.join(ANALYTICS_DIR, 'product_analytics.json')
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print(f"\n✅ Product analytics completed successfully!")
        print(f"📁 Results saved to: {output_file}")
        print(f"📦 Total Products Analyzed: {len(performance['all_products'])}")
        print(f"🏷️ Categories: {len(categories)}")
        
        return results
        
    except Exception as e:
        print(f"\n❌ Error in product analytics: {str(e)}")
        raise
    finally:
        spark.stop()

if __name__ == "__main__":
    run_product_analytics()
