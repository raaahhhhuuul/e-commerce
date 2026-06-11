@echo off
echo ========================================
echo Apache Spark Setup for DataMart
echo ========================================
echo.

echo Step 1: Installing Python dependencies...
pip install -r requirements.txt

echo.
echo Step 2: Testing Spark installation...
python -c "import pyspark; print('✅ PySpark version:', pyspark.__version__)"

echo.
echo Step 3: Testing MySQL connector...
python -c "import mysql.connector; print('✅ MySQL connector installed')"

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Download MySQL JDBC driver from:
echo    https://dev.mysql.com/downloads/connector/j/
echo 2. Place mysql-connector-j-8.0.33.jar in this directory
echo 3. Ensure MySQL database is seeded: cd ../.. ^&^& npm run seed
echo 4. Run Spark jobs: python run_all.py
echo.
pause
