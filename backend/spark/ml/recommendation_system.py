"""
Product Recommendation System using Apache Spark MLlib
Implements collaborative filtering using ALS (Alternating Least Squares)
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from config import get_spark_session, read_table, MODELS_DIR, RECOMMENDATIONS_DIR
from pyspark.sql.functions import (
    col, count, avg, sum as _sum, desc, explode, array, lit, struct
)
from pyspark.ml.recommendation import ALS
from pyspark.ml.evaluation import RegressionEvaluator
from pyspark.ml.feature import StringIndexer
import json
from datetime import datetime

def prepare_ratings_data(spark):
    """
    Prepare implicit ratings from order history
    """
    print("📊 Preparing ratings data...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Create implicit ratings based on:
    # - Purchase frequency
    # - Quantity purchased
    # - Recency
    ratings = orders_df.groupBy("user_id", "product_id").agg(
        count("order_id").alias("purchase_count"),
        _sum("quantity").alias("total_quantity"),
        avg("total_price").alias("avg_spent")
    ).withColumn(
        "rating",
        # Normalize rating between 1-5
        ((col("purchase_count") * 2) + (col("total_quantity") * 0.5)) / 2
    ).withColumn(
        "rating",
        # Cap at 5.0
        when(col("rating") > 5, 5.0).otherwise(col("rating"))
    )
    
    print(f"  ✅ Generated {ratings.count()} user-product ratings")
    
    return ratings

def train_als_model(spark, ratings_df):
    """
    Train ALS collaborative filtering model
    """
    print("🤖 Training ALS recommendation model...")
    
    # Split data
    train_data, test_data = ratings_df.randomSplit([0.8, 0.2], seed=42)
    
    # Build ALS model
    als = ALS(
        maxIter=10,
        regParam=0.1,
        userCol="user_id",
        itemCol="product_id",
        ratingCol="rating",
        coldStartStrategy="drop",
        implicitPrefs=False,
        nonnegative=True
    )
    
    # Train model
    model = als.fit(train_data)
    
    # Evaluate model
    predictions = model.transform(test_data)
    evaluator = RegressionEvaluator(
        metricName="rmse",
        labelCol="rating",
        predictionCol="prediction"
    )
    
    rmse = evaluator.evaluate(predictions)
    print(f"  📊 Model RMSE: {rmse:.4f}")
    
    # Save model
    model_path = os.path.join(MODELS_DIR, "als_recommendation_model")
    try:
        model.write().overwrite().save(model_path)
        print(f"  💾 Model saved to: {model_path}")
    except Exception as e:
        print(f"  ⚠️ Could not save model: {str(e)}")
    
    return model, rmse

def generate_user_recommendations(spark, model, num_recommendations=10):
    """
    Generate product recommendations for all users
    """
    print(f"🎯 Generating top {num_recommendations} recommendations per user...")
    
    products_df = read_table(spark, "products")
    users_df = read_table(spark, "users")
    
    # Generate recommendations for all users
    user_recs = model.recommendForAllUsers(num_recommendations)
    
    # Explode recommendations and join with product details
    user_recs_exploded = user_recs.select(
        col("user_id"),
        explode(col("recommendations")).alias("recommendation")
    ).select(
        col("user_id"),
        col("recommendation.product_id").alias("product_id"),
        col("recommendation.rating").alias("predicted_rating")
    )
    
    # Join with product details
    recommendations_with_details = user_recs_exploded.join(
        products_df,
        "product_id",
        "inner"
    ).join(
        users_df.select("user_id", "name", "email"),
        "user_id",
        "inner"
    ).select(
        "user_id",
        "name",
        "email",
        "product_id",
        col("name").alias("product_name"),
        "category",
        "price",
        "rating",
        "predicted_rating",
        "image_url"
    )
    
    print(f"  ✅ Generated recommendations for {user_recs.count()} users")
    
    return recommendations_with_details

def generate_product_similarities(spark, model, num_similar=5):
    """
    Generate similar products for each product
    """
    print(f"🔗 Generating top {num_similar} similar products...")
    
    products_df = read_table(spark, "products")
    
    # Generate similar items
    product_recs = model.recommendForAllItems(num_similar)
    
    # Explode and join with product details
    similar_products = product_recs.select(
        col("product_id"),
        explode(col("recommendations")).alias("recommendation")
    ).select(
        col("product_id").alias("source_product_id"),
        col("recommendation.user_id").alias("similar_product_id"),
        col("recommendation.rating").alias("similarity_score")
    )
    
    # Join with product details for both source and similar products
    similarities_with_details = similar_products.join(
        products_df.alias("source"),
        col("source_product_id") == col("source.product_id"),
        "inner"
    ).join(
        products_df.alias("similar"),
        col("similar_product_id") == col("similar.product_id"),
        "inner"
    ).select(
        col("source.product_id").alias("product_id"),
        col("source.name").alias("product_name"),
        col("similar.product_id").alias("similar_product_id"),
        col("similar.name").alias("similar_product_name"),
        col("similar.category").alias("similar_category"),
        col("similar.price").alias("similar_price"),
        col("similar.rating").alias("similar_rating"),
        col("similar.image_url").alias("similar_image_url"),
        "similarity_score"
    )
    
    print(f"  ✅ Generated similarities for {product_recs.count()} products")
    
    return similarities_with_details

def generate_category_recommendations(spark):
    """
    Generate popular products by category
    """
    print("🏷️ Generating category-based recommendations...")
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Calculate popularity by category
    category_popular = orders_df.join(
        products_df,
        "product_id",
        "inner"
    ).groupBy(
        "category",
        "product_id",
        col("name").alias("product_name"),
        "price",
        "rating",
        "image_url"
    ).agg(
        count("order_id").alias("order_count"),
        _sum("quantity").alias("total_sold"),
        _sum("total_price").alias("total_revenue")
    ).withColumn(
        "popularity_score",
        (col("order_count") * 2) + (col("total_sold") * 0.5)
    )
    
    # Get top products per category
    from pyspark.sql.window import Window
    from pyspark.sql.functions import row_number
    
    window_spec = Window.partitionBy("category").orderBy(desc("popularity_score"))
    
    top_by_category = category_popular.withColumn(
        "rank",
        row_number().over(window_spec)
    ).filter(col("rank") <= 5)
    
    return top_by_category

def generate_trending_recommendations(spark):
    """
    Generate trending products based on recent activity
    """
    print("📈 Generating trending recommendations...")
    
    from pyspark.sql.functions import datediff, current_date
    
    orders_df = read_table(spark, "orders")
    products_df = read_table(spark, "products")
    
    # Focus on last 7 days
    recent_orders = orders_df.filter(
        datediff(current_date(), col("order_date")) <= 7
    )
    
    # Calculate trending score
    trending = recent_orders.join(
        products_df,
        "product_id",
        "inner"
    ).groupBy(
        "product_id",
        col("name").alias("product_name"),
        "category",
        "price",
        "rating",
        "image_url"
    ).agg(
        count("order_id").alias("recent_orders"),
        _sum("quantity").alias("recent_quantity"),
        _sum("total_price").alias("recent_revenue")
    ).withColumn(
        "trending_score",
        (col("recent_orders") * 3) + (col("recent_quantity") * 1.5)
    ).orderBy(desc("trending_score")).limit(20)
    
    return trending

def run_recommendation_system():
    """
    Main function to run recommendation system
    """
    print("\n🚀 Starting Recommendation System Job...")
    print("=" * 60)
    
    spark = get_spark_session("Recommendation-System")
    
    try:
        from pyspark.sql.functions import when
        
        # Prepare data
        ratings_df = prepare_ratings_data(spark)
        
        # Train model
        model, rmse = train_als_model(spark, ratings_df)
        
        # Generate recommendations
        user_recommendations = generate_user_recommendations(spark, model, 10)
        product_similarities = generate_product_similarities(spark, model, 5)
        category_recommendations = generate_category_recommendations(spark)
        trending_recommendations = generate_trending_recommendations(spark)
        
        # Collect results
        user_recs_list = user_recommendations.collect()
        product_sims_list = product_similarities.collect()
        category_recs_list = category_recommendations.collect()
        trending_list = trending_recommendations.collect()
        
        # Organize by user
        user_recs_by_user = {}
        for rec in user_recs_list:
            user_id = rec['user_id']
            if user_id not in user_recs_by_user:
                user_recs_by_user[user_id] = {
                    'user_id': user_id,
                    'name': rec['name'],
                    'email': rec['email'],
                    'recommendations': []
                }
            user_recs_by_user[user_id]['recommendations'].append({
                'product_id': rec['product_id'],
                'product_name': rec['product_name'],
                'category': rec['category'],
                'price': float(rec['price']),
                'rating': float(rec['rating']) if rec['rating'] else 0,
                'predicted_rating': float(rec['predicted_rating']),
                'image_url': rec['image_url']
            })
        
        # Organize by product
        product_sims_by_product = {}
        for sim in product_sims_list:
            product_id = sim['product_id']
            if product_id not in product_sims_by_product:
                product_sims_by_product[product_id] = {
                    'product_id': product_id,
                    'product_name': sim['product_name'],
                    'similar_products': []
                }
            product_sims_by_product[product_id]['similar_products'].append({
                'product_id': sim['similar_product_id'],
                'product_name': sim['similar_product_name'],
                'category': sim['similar_category'],
                'price': float(sim['similar_price']),
                'rating': float(sim['similar_rating']) if sim['similar_rating'] else 0,
                'similarity_score': float(sim['similarity_score']),
                'image_url': sim['similar_image_url']
            })
        
        # Prepare results
        results = {
            'generated_at': datetime.now().isoformat(),
            'model_metrics': {
                'rmse': float(rmse),
                'algorithm': 'ALS (Alternating Least Squares)',
                'type': 'Collaborative Filtering'
            },
            'user_recommendations': list(user_recs_by_user.values()),
            'product_similarities': list(product_sims_by_product.values()),
            'category_recommendations': [dict(r.asDict()) for r in category_recs_list],
            'trending_products': [dict(r.asDict()) for r in trending_list]
        }
        
        # Save results
        output_file = os.path.join(RECOMMENDATIONS_DIR, 'recommendations.json')
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2, default=str)
        
        print(f"\n✅ Recommendation system completed successfully!")
        print(f"📁 Results saved to: {output_file}")
        print(f"👥 Users with recommendations: {len(user_recs_by_user)}")
        print(f"📦 Products with similarities: {len(product_sims_by_product)}")
        print(f"📈 Trending products: {len(trending_list)}")
        
        return results
        
    except Exception as e:
        print(f"\n❌ Error in recommendation system: {str(e)}")
        import traceback
        traceback.print_exc()
        raise
    finally:
        spark.stop()

if __name__ == "__main__":
    run_recommendation_system()
