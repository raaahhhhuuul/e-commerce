"""
Simplified Analytics without Hadoop dependency
Uses pandas for analytics instead of Spark for Windows compatibility
"""
import mysql.connector
import pandas as pd
import json
import os
from datetime import datetime, timedelta
from dotenv import load_dotenv

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(__file__), '../.env'))

# Database configuration
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'port': int(os.getenv('DB_PORT', '3306')),
    'database': os.getenv('DB_NAME', 'datamart_ecommerce'),
    'user': os.getenv('DB_USER', 'root'),
    'password': os.getenv('DB_PASSWORD', '')
}

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), '../spark_output')
ANALYTICS_DIR = os.path.join(OUTPUT_DIR, 'analytics')
RECOMMENDATIONS_DIR = os.path.join(OUTPUT_DIR, 'recommendations')

# Create directories
for directory in [OUTPUT_DIR, ANALYTICS_DIR, RECOMMENDATIONS_DIR]:
    os.makedirs(directory, exist_ok=True)

def get_db_connection():
    """Create database connection"""
    return mysql.connector.connect(**DB_CONFIG)

def run_sales_analytics():
    """Generate sales analytics"""
    print("\n📊 Running Sales Analytics...")
    
    try:
        conn = get_db_connection()
        
        # Daily sales
        daily_sales = pd.read_sql("""
            SELECT 
                DATE(order_date) as date,
                SUM(total_price) as revenue,
                COUNT(order_id) as order_count,
                AVG(total_price) as avg_order_value
            FROM orders
            GROUP BY DATE(order_date)
            ORDER BY date DESC
            LIMIT 30
        """, conn)
        
        # Revenue by status
        revenue_by_status = pd.read_sql("""
            SELECT 
                status,
                SUM(total_price) as revenue,
                COUNT(order_id) as order_count
            FROM orders
            GROUP BY status
        """, conn)
        
        # Total metrics
        total_metrics = pd.read_sql("""
            SELECT 
                SUM(total_price) as total_revenue,
                COUNT(order_id) as total_orders,
                AVG(total_price) as avg_order_value
            FROM orders
        """, conn)
        
        conn.close()
        
        results = {
            'generated_at': datetime.now().isoformat(),
            'trends': {
                'daily': daily_sales.to_dict('records')
            },
            'metrics': {
                'total': total_metrics.to_dict('records')[0],
                'by_status': revenue_by_status.to_dict('records')
            }
        }
        
        # Save results
        with open(os.path.join(ANALYTICS_DIR, 'sales_analytics.json'), 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print("✅ Sales analytics completed!")
        return results
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def run_product_analytics():
    """Generate product analytics"""
    print("\n📦 Running Product Analytics...")
    
    try:
        conn = get_db_connection()
        
        # Best performers
        best_products = pd.read_sql("""
            SELECT 
                p.product_id,
                p.name,
                p.category,
                p.price,
                COUNT(o.order_id) as order_count,
                SUM(o.quantity) as total_quantity_sold,
                SUM(o.total_price) as total_revenue
            FROM products p
            INNER JOIN orders o ON p.product_id = o.product_id
            GROUP BY p.product_id
            ORDER BY total_revenue DESC
            LIMIT 10
        """, conn)
        
        # Category performance
        categories = pd.read_sql("""
            SELECT 
                p.category,
                COUNT(o.order_id) as order_count,
                SUM(o.total_price) as total_revenue
            FROM products p
            INNER JOIN orders o ON p.product_id = o.product_id
            GROUP BY p.category
            ORDER BY total_revenue DESC
        """, conn)
        
        conn.close()
        
        results = {
            'generated_at': datetime.now().isoformat(),
            'performance': {
                'best_performers': best_products.to_dict('records')
            },
            'categories': categories.to_dict('records')
        }
        
        # Save results
        with open(os.path.join(ANALYTICS_DIR, 'product_analytics.json'), 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print("✅ Product analytics completed!")
        return results
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def run_customer_analytics():
    """Generate customer analytics"""
    print("\n👥 Running Customer Analytics...")
    
    try:
        conn = get_db_connection()
        
        # Top customers
        top_customers = pd.read_sql("""
            SELECT 
                u.user_id,
                u.name,
                u.email,
                u.city,
                u.state,
                COUNT(o.order_id) as order_count,
                SUM(o.total_price) as total_spent,
                AVG(o.total_price) as avg_order_value
            FROM users u
            INNER JOIN orders o ON u.user_id = o.user_id
            GROUP BY u.user_id
            ORDER BY total_spent DESC
            LIMIT 20
        """, conn)
        
        conn.close()
        
        results = {
            'generated_at': datetime.now().isoformat(),
            'top_customers': {
                'by_revenue': top_customers.to_dict('records')
            }
        }
        
        # Save results
        with open(os.path.join(ANALYTICS_DIR, 'customer_analytics.json'), 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print("✅ Customer analytics completed!")
        return results
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def run_recommendations():
    """Generate simple recommendations"""
    print("\n🎯 Running Recommendations...")
    
    try:
        conn = get_db_connection()
        
        # Trending products (last 7 days)
        trending = pd.read_sql("""
            SELECT 
                p.product_id,
                p.name as product_name,
                p.category,
                p.price,
                p.rating,
                p.image_url,
                COUNT(o.order_id) as recent_orders,
                SUM(o.quantity) as recent_quantity
            FROM products p
            INNER JOIN orders o ON p.product_id = o.product_id
            WHERE o.order_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)
            GROUP BY p.product_id
            ORDER BY recent_orders DESC
            LIMIT 20
        """, conn)
        
        conn.close()
        
        results = {
            'generated_at': datetime.now().isoformat(),
            'trending_products': trending.to_dict('records')
        }
        
        # Save results
        with open(os.path.join(RECOMMENDATIONS_DIR, 'recommendations.json'), 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print("✅ Recommendations completed!")
        return results
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def main():
    """Run all analytics"""
    print("\n" + "="*60)
    print("🚀 DATAMART ANALYTICS - QUICK RUN")
    print("="*60)
    
    jobs = [
        ("Sales Analytics", run_sales_analytics),
        ("Product Analytics", run_product_analytics),
        ("Customer Analytics", run_customer_analytics),
        ("Recommendations", run_recommendations)
    ]
    
    success_count = 0
    
    for job_name, job_func in jobs:
        result = job_func()
        if result:
            success_count += 1
    
    print("\n" + "="*60)
    print(f"📊 SUMMARY: {success_count}/{len(jobs)} jobs completed")
    print("="*60)
    
    if success_count == len(jobs):
        print("\n🎉 All analytics completed successfully!")
    else:
        print(f"\n⚠️  {len(jobs) - success_count} job(s) failed")

if __name__ == "__main__":
    main()
