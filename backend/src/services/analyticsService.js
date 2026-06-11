const moment = require('moment');
const _ = require('lodash');

class AnalyticsService {
  constructor() {
    this.analyticsCache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    this.notifications = [];
    this.hadoopJobs = [];
  }

  // Real-time analytics with mock data
  async getRealTimeAnalytics(period = '30d') {
    try {
      const cacheKey = `analytics_${period}`;
      const cached = this.analyticsCache.get(cacheKey);
      
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }

      // Generate mock analytics data
      const analytics = {
        totalRevenue: this.generateMockRevenue(period),
        totalOrders: this.generateMockOrders(period),
        totalCustomers: this.generateMockCustomers(period),
        averageOrderValue: 0,
        topProducts: this.generateMockTopProducts(),
        categoryPerformance: this.generateMockCategoryPerformance(),
        lastUpdated: new Date().toISOString()
      };

      analytics.averageOrderValue = analytics.totalOrders > 0 ? 
        Math.round(analytics.totalRevenue / analytics.totalOrders * 100) / 100 : 0;

      // Cache the result
      this.analyticsCache.set(cacheKey, {
        data: analytics,
        timestamp: Date.now()
      });

      return analytics;
    } catch (error) {
      console.error('Error in getRealTimeAnalytics:', error);
      throw error;
    }
  }

  // Run Hadoop analysis simulation
  async runHadoopAnalysis(period = '30d') {
    try {
      const jobId = `hadoop_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const job = {
        id: jobId,
        status: 'running',
        period,
        startTime: new Date().toISOString(),
        progress: 0,
        type: 'big_data_analysis'
      };

      this.hadoopJobs.push(job);

      // Simulate job completion after a delay
      setTimeout(() => {
        const jobIndex = this.hadoopJobs.findIndex(j => j.id === jobId);
        if (jobIndex !== -1) {
          this.hadoopJobs[jobIndex].status = 'completed';
          this.hadoopJobs[jobIndex].endTime = new Date().toISOString();
          this.hadoopJobs[jobIndex].progress = 100;
          this.hadoopJobs[jobIndex].results = this.generateMockHadoopResults(period);
        }
      }, 5000);

      return job;
    } catch (error) {
      console.error('Error in runHadoopAnalysis:', error);
      throw error;
    }
  }

  // Get notifications
  async getNotifications(limit = 10) {
    try {
      // Generate some mock notifications if we don't have enough
      while (this.notifications.length < limit) {
        this.notifications.push(this.generateMockNotification());
      }

      return this.notifications.slice(0, limit);
    } catch (error) {
      console.error('Error in getNotifications:', error);
      throw error;
    }
  }

  // Helper methods for generating mock data
  generateMockRevenue(period) {
    const baseRevenue = {
      '7d': 15000,
      '30d': 75000,
      '90d': 225000,
      '1y': 900000
    };
    return baseRevenue[period] + Math.floor(Math.random() * 10000);
  }

  generateMockOrders(period) {
    const baseOrders = {
      '7d': 150,
      '30d': 750,
      '90d': 2250,
      '1y': 9000
    };
    return baseOrders[period] + Math.floor(Math.random() * 100);
  }

  generateMockCustomers(period) {
    const baseCustomers = {
      '7d': 50,
      '30d': 250,
      '90d': 750,
      '1y': 3000
    };
    return baseCustomers[period] + Math.floor(Math.random() * 50);
  }

  generateMockTopProducts() {
    const products = [
      { name: 'Wireless Headphones', sales: 1250, revenue: 18750 },
      { name: 'Smart Watch', sales: 980, revenue: 19600 },
      { name: 'Laptop Stand', sales: 2100, revenue: 10500 },
      { name: 'USB-C Hub', sales: 850, revenue: 12750 },
      { name: 'Bluetooth Speaker', sales: 1200, revenue: 14400 }
    ];
    return products.sort((a, b) => b.sales - a.sales);
  }

  generateMockCategoryPerformance() {
    const categories = [
      { name: 'Electronics', revenue: 45000, orders: 450, growth: 12.5 },
      { name: 'Accessories', revenue: 25000, orders: 500, growth: 8.3 },
      { name: 'Gadgets', revenue: 20000, orders: 200, growth: 15.7 },
      { name: 'Home', revenue: 15000, orders: 300, growth: 5.2 },
      { name: 'Fashion', revenue: 10000, orders: 250, growth: -2.1 }
    ];
    return categories.sort((a, b) => b.revenue - a.revenue);
  }

  generateMockHadoopResults(period) {
    return {
      dataProcessed: `${Math.floor(Math.random() * 1000)}GB`,
      processingTime: `${Math.floor(Math.random() * 30) + 5} minutes`,
      insights: [
        'Peak sales occur on weekends',
        'Electronics category shows 15% growth',
        'Customer retention rate improved by 8%',
        'Mobile traffic increased by 25%'
      ],
      recommendations: [
        'Increase inventory for electronics',
        'Optimize mobile user experience',
        'Launch weekend promotions',
        'Focus on customer retention campaigns'
      ]
    };
  }

  generateMockNotification() {
    const types = ['order', 'analytics', 'system', 'alert'];
    const messages = [
      'New order received from customer',
      'Analytics data updated',
      'System performance optimized',
      'High traffic detected'
    ];
    
    return {
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: types[Math.floor(Math.random() * types.length)],
      message: messages[Math.floor(Math.random() * messages.length)],
      timestamp: new Date().toISOString(),
      read: false
    };
  }

  // Clear cache
  clearCache() {
    this.analyticsCache.clear();
  }

  // Notify analytics change
  notifyAnalyticsChange() {
    this.clearCache();
  }
}

module.exports = new AnalyticsService();