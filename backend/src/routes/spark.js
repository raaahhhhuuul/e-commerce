const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { spawn } = require('child_process');

const router = express.Router();

// Path to Spark output directory
const SPARK_OUTPUT_DIR = path.join(__dirname, '../../spark_output');
const ANALYTICS_DIR = path.join(SPARK_OUTPUT_DIR, 'analytics');
const RECOMMENDATIONS_DIR = path.join(SPARK_OUTPUT_DIR, 'recommendations');

/**
 * Helper function to read JSON file
 */
async function readSparkOutput(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Helper function to run Spark job
 */
function runSparkJob(scriptPath) {
  return new Promise((resolve, reject) => {
    const python = spawn('python', [scriptPath]);
    
    let stdout = '';
    let stderr = '';
    
    python.stdout.on('data', (data) => {
      stdout += data.toString();
      console.log(data.toString());
    });
    
    python.stderr.on('data', (data) => {
      stderr += data.toString();
      console.error(data.toString());
    });
    
    python.on('close', (code) => {
      if (code === 0) {
        resolve({ success: true, output: stdout });
      } else {
        reject(new Error(`Spark job failed with code ${code}: ${stderr}`));
      }
    });
  });
}

// @desc    Get sales analytics from Spark
// @route   GET /api/spark/sales-analytics
// @access  Public
router.get('/sales-analytics', async (req, res) => {
  try {
    const filePath = path.join(ANALYTICS_DIR, 'sales_analytics.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Sales analytics not found. Run analytics job first.'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error fetching sales analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sales analytics',
      error: error.message
    });
  }
});

// @desc    Get product analytics from Spark
// @route   GET /api/spark/product-analytics
// @access  Public
router.get('/product-analytics', async (req, res) => {
  try {
    const filePath = path.join(ANALYTICS_DIR, 'product_analytics.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Product analytics not found. Run analytics job first.'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error fetching product analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch product analytics',
      error: error.message
    });
  }
});

// @desc    Get customer analytics from Spark
// @route   GET /api/spark/customer-analytics
// @access  Public
router.get('/customer-analytics', async (req, res) => {
  try {
    const filePath = path.join(ANALYTICS_DIR, 'customer_analytics.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Customer analytics not found. Run analytics job first.'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error fetching customer analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customer analytics',
      error: error.message
    });
  }
});

// @desc    Get sales forecasting from Spark
// @route   GET /api/spark/sales-forecasting
// @access  Public
router.get('/sales-forecasting', async (req, res) => {
  try {
    const filePath = path.join(ANALYTICS_DIR, 'sales_forecasting.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Sales forecasting not found. Run forecasting job first.'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error fetching sales forecasting:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sales forecasting',
      error: error.message
    });
  }
});

// @desc    Get all recommendations
// @route   GET /api/spark/recommendations
// @access  Public
router.get('/recommendations', async (req, res) => {
  try {
    const filePath = path.join(RECOMMENDATIONS_DIR, 'recommendations.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Recommendations not found. Run recommendation job first.'
      });
    }
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recommendations',
      error: error.message
    });
  }
});

// @desc    Get recommendations for specific user
// @route   GET /api/spark/recommendations/user/:userId
// @access  Public
router.get('/recommendations/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const filePath = path.join(RECOMMENDATIONS_DIR, 'recommendations.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Recommendations not found. Run recommendation job first.'
      });
    }
    
    // Find user recommendations
    const userRecs = data.user_recommendations?.find(
      rec => rec.user_id === parseInt(userId)
    );
    
    if (!userRecs) {
      return res.status(404).json({
        success: false,
        message: 'No recommendations found for this user'
      });
    }
    
    res.json({
      success: true,
      data: userRecs
    });
  } catch (error) {
    console.error('Error fetching user recommendations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user recommendations',
      error: error.message
    });
  }
});

// @desc    Get similar products for a product
// @route   GET /api/spark/recommendations/product/:productId
// @access  Public
router.get('/recommendations/product/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const filePath = path.join(RECOMMENDATIONS_DIR, 'recommendations.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Recommendations not found. Run recommendation job first.'
      });
    }
    
    // Find product similarities
    const productSims = data.product_similarities?.find(
      sim => sim.product_id === parseInt(productId)
    );
    
    if (!productSims) {
      return res.status(404).json({
        success: false,
        message: 'No similar products found'
      });
    }
    
    res.json({
      success: true,
      data: productSims
    });
  } catch (error) {
    console.error('Error fetching product similarities:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch product similarities',
      error: error.message
    });
  }
});

// @desc    Get trending products
// @route   GET /api/spark/trending
// @access  Public
router.get('/trending', async (req, res) => {
  try {
    const filePath = path.join(RECOMMENDATIONS_DIR, 'recommendations.json');
    const data = await readSparkOutput(filePath);
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Trending data not found. Run recommendation job first.'
      });
    }
    
    res.json({
      success: true,
      data: {
        trending_products: data.trending_products || [],
        generated_at: data.generated_at
      }
    });
  } catch (error) {
    console.error('Error fetching trending products:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch trending products',
      error: error.message
    });
  }
});

// @desc    Run all Spark analytics jobs
// @route   POST /api/spark/run-analytics
// @access  Public
router.post('/run-analytics', async (req, res) => {
  try {
    const sparkPath = path.join(__dirname, '../../spark/run_all.py');
    
    // Start job asynchronously
    const jobPromise = runSparkJob(sparkPath);
    
    // Send immediate response
    res.json({
      success: true,
      message: 'Spark analytics jobs started',
      status: 'running'
    });
    
    // Wait for job to complete in background
    jobPromise
      .then(() => {
        console.log('✅ All Spark jobs completed successfully');
        // Emit socket event if needed
        const io = req.app.get('io');
        if (io) {
          io.to('admin-room').emit('spark-analytics-complete', {
            success: true,
            timestamp: new Date().toISOString()
          });
        }
      })
      .catch(error => {
        console.error('❌ Spark jobs failed:', error);
        const io = req.app.get('io');
        if (io) {
          io.to('admin-room').emit('spark-analytics-error', {
            success: false,
            error: error.message,
            timestamp: new Date().toISOString()
          });
        }
      });
      
  } catch (error) {
    console.error('Error starting Spark jobs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to start Spark jobs',
      error: error.message
    });
  }
});

// @desc    Get dashboard summary (all analytics combined)
// @route   GET /api/spark/dashboard
// @access  Public
router.get('/dashboard', async (req, res) => {
  try {
    // Read all analytics files
    const [sales, products, customers, forecasting, recommendations] = await Promise.all([
      readSparkOutput(path.join(ANALYTICS_DIR, 'sales_analytics.json')),
      readSparkOutput(path.join(ANALYTICS_DIR, 'product_analytics.json')),
      readSparkOutput(path.join(ANALYTICS_DIR, 'customer_analytics.json')),
      readSparkOutput(path.join(ANALYTICS_DIR, 'sales_forecasting.json')),
      readSparkOutput(path.join(RECOMMENDATIONS_DIR, 'recommendations.json'))
    ]);
    
    // Combine into dashboard summary
    const dashboard = {
      sales: sales ? {
        total_revenue: sales.metrics?.total?.revenue || 0,
        total_orders: sales.metrics?.total?.orders || 0,
        avg_order_value: sales.metrics?.total?.avg_order_value || 0,
        recent_30d: sales.metrics?.recent_30d || {},
        daily_trend: sales.trends?.daily?.slice(-7) || []
      } : null,
      products: products ? {
        best_performers: products.performance?.best_performers?.slice(0, 5) || [],
        categories: products.categories || [],
        trending: products.trending?.slice(0, 10) || []
      } : null,
      customers: customers ? {
        top_customers: customers.top_customers?.by_revenue?.slice(0, 10) || [],
        segments: customers.segmentation?.summary || []
      } : null,
      forecasting: forecasting ? {
        next_7_days: forecasting.product_forecasts?.filter(f => {
          const date = new Date(f.forecast_date);
          const now = new Date();
          const diff = (date - now) / (1000 * 60 * 60 * 24);
          return diff >= 0 && diff <= 7;
        }) || []
      } : null,
      recommendations: recommendations ? {
        trending: recommendations.trending_products?.slice(0, 10) || []
      } : null,
      last_updated: sales?.generated_at || new Date().toISOString()
    };
    
    res.json({
      success: true,
      dashboard
    });
  } catch (error) {
    console.error('Error fetching dashboard:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error.message
    });
  }
});

module.exports = router;
