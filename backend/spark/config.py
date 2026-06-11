"""
Apache Spark Configuration for DataMart E-commerce Analytics
"""
import os
from pyspark.sql import SparkSession
from pyspark.conf import SparkConf

# Database configuration
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'port': os.getenv('DB_PORT', '3306'),
    'database': os.getenv('DB_NAME', 'datamart_ecommerce'),
    'user': os.getenv('DB_USER', 'root'),
    'password': os.getenv('DB_PASSWORD', ''),
    'driver': 'com.mysql.cj.jdbc.Driver'
}

# JDBC URL
JDBC_URL = f"jdbc:mysql://{DB_CONFIG['host']}:{DB_CONFIG['port']}/{DB_CONFIG['database']}"

# Spark configuration
SPARK_CONFIG = {
    'spark.app.name': 'DataMart-Analytics',
    'spark.master': 'local[*]',
    'spark.executor.memory': '2g',
    'spark.driver.memory': '2g',
    'spark.sql.shuffle.partitions': '10',
    'spark.sql.adaptive.enabled': 'true',
    'spark.jars': os.path.join(os.path.dirname(__file__), 'mysql-connector-j-8.0.33.jar')
}

# Output paths
OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'spark_output')
MODELS_DIR = os.path.join(OUTPUT_DIR, 'models')
ANALYTICS_DIR = os.path.join(OUTPUT_DIR, 'analytics')
RECOMMENDATIONS_DIR = os.path.join(OUTPUT_DIR, 'recommendations')

# Create directories if they don't exist
for directory in [OUTPUT_DIR, MODELS_DIR, ANALYTICS_DIR, RECOMMENDATIONS_DIR]:
    os.makedirs(directory, exist_ok=True)

def get_spark_session(app_name="DataMart-Analytics"):
    """
    Create and return a Spark session with MySQL JDBC configuration
    """
    conf = SparkConf()
    for key, value in SPARK_CONFIG.items():
        conf.set(key, value)
    
    spark = SparkSession.builder \
        .config(conf=conf) \
        .getOrCreate()
    
    spark.sparkContext.setLogLevel("WARN")
    return spark

def read_table(spark, table_name):
    """
    Read a table from MySQL database
    """
    return spark.read \
        .format("jdbc") \
        .option("url", JDBC_URL) \
        .option("dbtable", table_name) \
        .option("user", DB_CONFIG['user']) \
        .option("password", DB_CONFIG['password']) \
        .option("driver", DB_CONFIG['driver']) \
        .load()

def write_results(df, output_path, mode="overwrite"):
    """
    Write results to JSON file
    """
    df.coalesce(1).write.mode(mode).json(output_path)
