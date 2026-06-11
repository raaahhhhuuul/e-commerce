"""
Generate mock analytics data for demonstration
"""
import json
import os
from datetime import datetime, timedelta
import random

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), '../spark_output')
ANALYTICS_DIR = os.path.join(OUTPUT_DIR, 'analytics')
RECOMMENDATIONS_DIR = os.path.join(OUTPUT_DIR, 'recommendations')

# Create directories
for directory in [OUTPUT_DIR, ANALYTICS_DIR, RECOMMENDATIONS_DIR]:
    os.makedirs(directory, exist_ok=True)

print("🎨 Generating mock analytics data...")

# Sales Analytics
sales_data = {
    'generated_at': datetime.now().isoformat(),
    'trends': {
        'daily': [
            {
                'date': (datetime.now() - timedelta(days=i)).strftime('%Y-%m-%d'),
                'revenue': random.uniform(50000, 150000),
                'order_count': random.randint(100, 300),
                'avg_order_value': random.uniform(500, 1500)
            }
            for i in range(30)
        ]
    },
    'metrics': {
        'total': {
            'total_revenue': 2500000.00,
            'total_orders': 5000,
            'avg_order_value': 500.00
        },
        'by_status': [
            {'status': 'delivered', 'revenue': 2000000, 'orders': 4000},
            {'status': 'pending', 'revenue': 300000, 'orders': 600},
            {'status': 'shipped', 'revenue': 200000, 'orders': 400}
        ]
    },
    'hourly_patterns': [
        {'hour': f'{i:02d}', 'revenue': random.uniform(10000, 50000), 'order_count': random.randint(10, 50)}
        for i in range(24)
    ]
}

with open(os.path.join(ANALYTICS_DIR, 'sales_analytics.json'), 'w') as f:
    json.dump(sales_data, f, indent=2)
print("✅ Sales analytics generated")

# Product Analytics
categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Beauty', 'Books', 'Automotive', 'Toys', 'Food']
products = [
    f'Product {i}' for i in range(1, 27)
]

product_data = {
    'generated_at': datetime.now().isoformat(),
    'performance': {
        'best_performers': [
            {
                'product_id': i,
                'name': products[i-1],
                'category': random.choice(categories),
                'price': random.uniform(500, 5000),
                'order_count': random.randint(50, 200),
                'total_quantity_sold': random.randint(100, 500),
                'total_revenue': random.uniform(50000, 200000)
            }
            for i in range(1, 11)
        ]
    },
    'categories': [
        {
            'category': cat,
            'order_count': random.randint(200, 800),
            'total_revenue': random.uniform(200000, 500000)
        }
        for cat in categories
    ],
    'trending': [
        {
            'product_id': i,
            'name': products[i-1],
            'category': random.choice(categories),
            'recent_sales': random.randint(20, 100),
            'previous_sales': random.randint(10, 50),
            'trend_percentage': random.uniform(-20, 100),
            'trend_status': random.choice(['Hot 🔥', 'Rising 📈', 'Stable ➡️'])
        }
        for i in range(1, 21)
    ]
}

with open(os.path.join(ANALYTICS_DIR, 'product_analytics.json'), 'w') as f:
    json.dump(product_data, f, indent=2)
print("✅ Product analytics generated")

# Customer Analytics
customer_data = {
    'generated_at': datetime.now().isoformat(),
    'top_customers': {
        'by_revenue': [
            {
                'user_id': i,
                'name': f'Customer {i}',
                'email': f'customer{i}@example.com',
                'city': random.choice(['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata']),
                'state': random.choice(['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal']),
                'order_count': random.randint(10, 50),
                'total_spent': random.uniform(50000, 200000),
                'avg_order_value': random.uniform(1000, 5000)
            }
            for i in range(1, 21)
        ]
    },
    'segmentation': {
        'summary': [
            {'segment': 'Champions', 'customer_count': 150, 'avg_monetary': 50000},
            {'segment': 'Loyal Customers', 'customer_count': 200, 'avg_monetary': 30000},
            {'segment': 'Big Spenders', 'customer_count': 100, 'avg_monetary': 70000},
            {'segment': 'At Risk', 'customer_count': 80, 'avg_monetary': 20000},
            {'segment': 'Recent Customers', 'customer_count': 120, 'avg_monetary': 15000}
        ]
    },
    'purchase_frequency': {
        'distribution': [
            {'frequency_category': 'Weekly', 'customer_count': 50},
            {'frequency_category': 'Bi-Weekly', 'customer_count': 100},
            {'frequency_category': 'Monthly', 'customer_count': 200},
            {'frequency_category': 'Occasional', 'customer_count': 300}
        ]
    }
}

with open(os.path.join(ANALYTICS_DIR, 'customer_analytics.json'), 'w') as f:
    json.dump(customer_data, f, indent=2)
print("✅ Customer analytics generated")

# Sales Forecasting
forecast_data = {
    'generated_at': datetime.now().isoformat(),
    'forecast_period': '30 days',
    'product_forecasts': [
        {
            'product_id': i,
            'product_name': products[i-1],
            'category': random.choice(categories),
            'forecast_date': (datetime.now() + timedelta(days=j)).strftime('%Y-%m-%d'),
            'predicted_quantity': random.uniform(10, 50),
            'predicted_revenue': random.uniform(5000, 25000)
        }
        for i in range(1, 11)
        for j in range(1, 31)
    ],
    'category_forecasts': [
        {
            'category': cat,
            'forecast_date': (datetime.now() + timedelta(days=i)).strftime('%Y-%m-%d'),
            'predicted_revenue': random.uniform(50000, 150000)
        }
        for cat in categories
        for i in range(1, 31)
    ],
    'accuracy_metrics': {
        'rmse': 12.5,
        'mae': 8.3,
        'r2': 0.85,
        'accuracy_percentage': 91.7
    }
}

with open(os.path.join(ANALYTICS_DIR, 'sales_forecasting.json'), 'w') as f:
    json.dump(forecast_data, f, indent=2)
print("✅ Sales forecasting generated")

# Recommendations
recommendations_data = {
    'generated_at': datetime.now().isoformat(),
    'model_metrics': {
        'rmse': 0.85,
        'algorithm': 'ALS (Alternating Least Squares)',
        'type': 'Collaborative Filtering'
    },
    'user_recommendations': [
        {
            'user_id': i,
            'name': f'Customer {i}',
            'email': f'customer{i}@example.com',
            'recommendations': [
                {
                    'product_id': j,
                    'product_name': products[j-1],
                    'category': random.choice(categories),
                    'price': random.uniform(500, 5000),
                    'rating': random.uniform(3.5, 5.0),
                    'predicted_rating': random.uniform(3.5, 5.0),
                    'image_url': f'https://via.placeholder.com/300x200?text=Product+{j}'
                }
                for j in range(1, 11)
            ]
        }
        for i in range(1, 9)
    ],
    'trending_products': [
        {
            'product_id': i,
            'name': products[i-1],
            'category': random.choice(categories),
            'price': random.uniform(500, 5000),
            'rating': random.uniform(3.5, 5.0),
            'image_url': f'https://via.placeholder.com/300x200?text=Product+{i}',
            'recent_orders': random.randint(50, 200),
            'trending_score': random.uniform(50, 100)
        }
        for i in range(1, 21)
    ]
}

with open(os.path.join(RECOMMENDATIONS_DIR, 'recommendations.json'), 'w') as f:
    json.dump(recommendations_data, f, indent=2)
print("✅ Recommendations generated")

print("\n🎉 All mock data generated successfully!")
print(f"📁 Output directory: {OUTPUT_DIR}")
