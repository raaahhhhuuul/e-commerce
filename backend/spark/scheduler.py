"""
Batch Scheduler for Spark Analytics Jobs
Runs analytics and ML jobs on schedule
"""
import schedule
import time
import subprocess
import sys
import os
from datetime import datetime

# Add parent directory to path
sys.path.append(os.path.dirname(__file__))

def run_job(job_name, script_path):
    """
    Run a Spark job
    """
    print(f"\n{'='*60}")
    print(f"🕐 [{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Starting: {job_name}")
    print(f"{'='*60}")
    
    try:
        result = subprocess.run(
            [sys.executable, script_path],
            capture_output=True,
            text=True,
            cwd=os.path.dirname(script_path)
        )
        
        if result.returncode == 0:
            print(f"✅ {job_name} completed successfully")
            print(result.stdout)
        else:
            print(f"❌ {job_name} failed")
            print(result.stderr)
            
    except Exception as e:
        print(f"❌ Error running {job_name}: {str(e)}")

def run_all_analytics():
    """
    Run all analytics jobs
    """
    base_path = os.path.dirname(__file__)
    
    jobs = [
        ("Sales Analytics", os.path.join(base_path, "analytics", "sales_analytics.py")),
        ("Product Analytics", os.path.join(base_path, "analytics", "product_analytics.py")),
        ("Customer Analytics", os.path.join(base_path, "analytics", "customer_analytics.py")),
        ("Sales Forecasting", os.path.join(base_path, "ml", "sales_forecasting.py")),
        ("Recommendation System", os.path.join(base_path, "ml", "recommendation_system.py"))
    ]
    
    for job_name, script_path in jobs:
        run_job(job_name, script_path)
        time.sleep(2)  # Small delay between jobs

def run_quick_analytics():
    """
    Run quick analytics (sales and products only)
    """
    base_path = os.path.dirname(__file__)
    
    jobs = [
        ("Sales Analytics", os.path.join(base_path, "analytics", "sales_analytics.py")),
        ("Product Analytics", os.path.join(base_path, "analytics", "product_analytics.py"))
    ]
    
    for job_name, script_path in jobs:
        run_job(job_name, script_path)
        time.sleep(2)

def run_recommendations_only():
    """
    Run recommendations system only
    """
    base_path = os.path.dirname(__file__)
    run_job(
        "Recommendation System",
        os.path.join(base_path, "ml", "recommendation_system.py")
    )

def setup_schedule():
    """
    Setup job schedule
    """
    print("\n🚀 Spark Analytics Scheduler Started")
    print("=" * 60)
    print("📅 Schedule:")
    print("  - Full Analytics: Every day at 2:00 AM")
    print("  - Quick Analytics: Every 6 hours")
    print("  - Recommendations: Every 4 hours")
    print("=" * 60)
    
    # Full analytics daily at 2 AM
    schedule.every().day.at("02:00").do(run_all_analytics)
    
    # Quick analytics every 6 hours
    schedule.every(6).hours.do(run_quick_analytics)
    
    # Recommendations every 4 hours
    schedule.every(4).hours.do(run_recommendations_only)
    
    # Run immediately on startup
    print("\n🎯 Running initial analytics...")
    run_all_analytics()

def main():
    """
    Main scheduler loop
    """
    setup_schedule()
    
    print("\n⏰ Scheduler is running. Press Ctrl+C to stop.")
    print("=" * 60)
    
    try:
        while True:
            schedule.run_pending()
            time.sleep(60)  # Check every minute
    except KeyboardInterrupt:
        print("\n\n👋 Scheduler stopped by user")
        sys.exit(0)

if __name__ == "__main__":
    main()
