const express = require('express');
const { query, validationResult } = require('express-validator');
const analyticsService = require('../services/analyticsService');
const { Order, Product, User } = require('../models');
const { Op } = require('sequelize');
const { sequelize } = require('../config/database');

const router = express.Router();

// @desc    Get real-time analytics data from MySQL
// @route   GET /api/analytics/realtime
// @access  Public
router.get('/realtime', [
  query('period').optional().isIn(['7d', '30d', '90d', '1y']).withMessage('Invalid period')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { period = '30d' } = req.query;
    
    // Calculate date range
    const periodDays = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '1y': 365
    };
    
    const daysAgo = periodDays[period] || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);

    // Get analytics from database
    const [totalRevenue] = await sequelize.query(
      'SELECT COALESCE(SUM(total_price), 0) as revenue FROM orders WHERE order_date >= ?',
      { replacements: [startDate], type: sequelize.QueryTypes.SELECT }
    );

    const totalOrders = await Order.count({
      where: {
        order_date: { [Op.gte]: startDate }
      }
    });

    const totalCustomers = await User.count({
      where: {
        role: 'user'
      }
    });

    const averageOrderValue = totalOrders > 0 ? 
      (parseFloat(totalRevenue.revenue) / totalOrders).toFixed(2) : 0;

    // Get top products
    const topProducts = await sequelize.query(
      `SELECT p.product_id, p.name, p.price, p.category, 
              COUNT(o.order_id) as order_count,
              SUM(o.quantity) as total_quantity,
              SUM(o.total_price) as total_revenue
       FROM products p
       INNER JOIN orders o ON p.product_id = o.product_id
       WHERE o.order_date >= ?
       GROUP BY p.product_id
       ORDER BY total_revenue DESC
       LIMIT 10`,
      { replacements: [startDate], type: sequelize.QueryTypes.SELECT }
    );

    // Get category performance
    const categoryPerformance = await sequelize.query(
      `SELECT p.category,
              COUNT(o.order_id) as order_count,
              SUM(o.total_price) as revenue
       FROM products p
       INNER JOIN orders o ON p.product_id = o.product_id
       WHERE o.order_date >= ?
       GROUP BY p.category
       ORDER BY revenue DESC`,
      { replacements: [startDate], type: sequelize.QueryTypes.SELECT }
    );

    const analytics = {
      totalRevenue: parseFloat(totalRevenue.revenue),
      totalOrders,
      totalCustomers,
      averageOrderValue: parseFloat(averageOrderValue),
      topProducts,
      categoryPerformance,
      lastUpdated: new Date().toISOString(),
      period
    };

    res.json({
      success: true,
      analytics
    });
  } catch (error) {
    console.error('Error fetching real-time analytics:', error);
    
    // Fallback to mock data if database is not available
    console.log('⚠️ Using mock analytics data (MySQL not connected)');
    const { period = '30d' } = req.query;
    const mockAnalytics = await analyticsService.getRealTimeAnalytics(period);
    
    res.json({
      success: true,
      analytics: mockAnalytics,
      usingMockData: true
    });
  }
});

// @desc    Run Hadoop analysis simulation
// @route   POST /api/analytics/hadoop
// @access  Public
router.post('/hadoop', [
  query('period').optional().isIn(['7d', '30d', '90d', '1y']).withMessage('Invalid period')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { period = '30d' } = req.query;
    const job = await analyticsService.runHadoopAnalysis(period);

    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Error running Hadoop analysis:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to run Hadoop analysis'
    });
  }
});

// @desc    Get notifications
// @route   GET /api/analytics/notifications
// @access  Public
router.get('/notifications', [
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array()
      });
    }

    const { limit = 10 } = req.query;
    const notifications = await analyticsService.getNotifications(parseInt(limit));

    res.json({
      success: true,
      notifications
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notifications'
    });
  }
});

module.exports = router;