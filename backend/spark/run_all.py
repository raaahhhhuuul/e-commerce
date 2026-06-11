"""
Master script to run all Spark analytics jobs
"""
import sys
import os

# Add current directory to path
sys.path.append(os.path.dirname(__file__))

from analytics.sales_analytics import run_sales_analytics
from analytics.product_analytics import run_product_analytics
from analytics.customer_analytics import run_customer_analytics
from ml.sales_forecasting import run_sales_forecasting
from ml.recommendation_system import run_recommendation_system

def main():
    """
    Run all analytics and ML jobs
    """
    print("\n" + "="*60)
    print("🚀 DATAMART SPARK ANALYTICS - FULL RUN")
    print("="*60)
    
    jobs = [
        ("📊 Sales Analytics", run_sales_analytics),
        ("📦 Product Analytics", run_product_analytics),
        ("👥 Customer Analytics", run_customer_analytics),
        ("🔮 Sales Forecasting", run_sales_forecasting),
        ("🎯 Recommendation System", run_recommendation_system)
    ]
    
    results = {}
    failed_jobs = []
    
    for job_name, job_func in jobs:
        print(f"\n\n{'='*60}")
        print(f"Starting: {job_name}")
        print(f"{'='*60}")
        
        try:
            result = job_func()
            results[job_name] = "SUCCESS"
            print(f"\n✅ {job_name} completed successfully!")
        except Exception as e:
            results[job_name] = f"FAILED: {str(e)}"
            failed_jobs.append(job_name)
            print(f"\n❌ {job_name} failed: {str(e)}")
    
    # Summary
    print("\n\n" + "="*60)
    print("📊 EXECUTION SUMMARY")
    print("="*60)
    
    for job_name, status in results.items():
        icon = "✅" if status == "SUCCESS" else "❌"
        print(f"{icon} {job_name}: {status}")
    
    print(f"\n📈 Success Rate: {len([s for s in results.values() if s == 'SUCCESS'])}/{len(jobs)}")
    
    if failed_jobs:
        print(f"\n⚠️  Failed Jobs: {', '.join(failed_jobs)}")
        sys.exit(1)
    else:
        print("\n🎉 All jobs completed successfully!")
        sys.exit(0)

if __name__ == "__main__":
    main()
