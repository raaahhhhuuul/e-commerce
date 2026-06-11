const express = require('express');
const cors = require('cors');
const http = require('http');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use('/api/', limiter);

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Serve test HTML file
app.get('/test', (req, res) => {
  res.sendFile(path.join(__dirname, 'test-frontend.html'));
});

// Mock data for testing
const mockAnalytics = {
  totalRevenue: 125000,
  totalOrders: 450,
  totalCustomers: 320,
  averageOrderValue: 277.78,
  topProducts: [
    { productName: 'iPhone 15 Pro', totalSales: 25000, totalQuantity: 25 },
    { productName: 'MacBook Pro M3', totalSales: 18000, totalQuantity: 8 },
    { productName: 'Samsung Galaxy S24', totalSales: 15000, totalQuantity: 30 }
  ],
  categoryPerformance: [
    { category: 'Electronics', totalSales: 85000, totalQuantity: 120 },
    { category: 'Accessories', totalSales: 25000, totalQuantity: 200 },
    { category: 'Gadgets', totalSales: 15000, totalQuantity: 50 }
  ],
  lastUpdated: new Date().toISOString()
};

const mockNotifications = [
  {
    id: 'notif_1',
    type: 'new_order',
    message: 'New order placed: ORD-000001 - $299.99',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    read: false
  },
  {
    id: 'notif_2',
    type: 'sales_milestone',
    message: 'Sales milestone reached: $125,000 in 30d',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    read: false
  },
  {
    id: 'notif_3',
    type: 'hadoop_job_completed',
    message: 'Hadoop analysis completed: sales-trends - Results available',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: true
  }
];

// API Routes
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'E-commerce API Server (Mock Mode)',
    database: 'Mock Mode - No Database Required',
    websockets: 'Socket.io Ready'
  });
});

// Mock analytics endpoints
app.get('/api/analytics/realtime', (req, res) => {
  const period = req.query.period || '30d';
  res.json({
    success: true,
    analytics: {
      ...mockAnalytics,
      period,
      lastUpdated: new Date().toISOString()
    }
  });
});

app.get('/api/analytics/notifications', (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  res.json({
    success: true,
    notifications: mockNotifications.slice(0, limit)
  });
});

app.post('/api/analytics/hadoop', (req, res) => {
  const { analysisType, parameters } = req.body;
  
  const job = {
    jobId: `job_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`,
    analysisType,
    parameters,
    status: 'RUNNING',
    progress: 0,
    startTime: new Date().toISOString(),
    endTime: null
  };

  res.json({
    success: true,
    job
  });
});

app.get('/api/analytics/hadoop/:jobId', (req, res) => {
  const { jobId } = req.params;
  
  res.json({
    success: true,
    status: {
      jobId,
      status: 'COMPLETED',
      progress: 100,
      startTime: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      endTime: new Date().toISOString(),
      results: {
        totalSales: 125000,
        topProducts: mockAnalytics.topProducts,
        categoryPerformance: mockAnalytics.categoryPerformance
      }
    }
  });
});

app.get('/api/analytics/hadoop/:jobId/results', (req, res) => {
  const { jobId } = req.params;
  
  res.json({
    success: true,
    results: {
      totalSales: 125000,
      topProducts: mockAnalytics.topProducts,
      categoryPerformance: mockAnalytics.categoryPerformance,
      insights: [
        'Electronics category shows 15% growth',
        'iPhone 15 Pro is the top-selling product',
        'Average order value increased by 8%'
      ]
    }
  });
});

// Mock order creation endpoint
app.post('/api/orders', (req, res) => {
  const { items, paymentMethod, shippingAddress } = req.body;
  
  // Simulate order creation
  const order = {
    id: `order_${Date.now()}`,
    orderNumber: `ORD-${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`,
    customerId: 'customer_123',
    items: items || [],
    totalAmount: 299.99,
    status: 'pending',
    paymentMethod: paymentMethod || 'credit_card',
    shippingAddress: shippingAddress || {},
    createdAt: new Date().toISOString()
  };

  // Simulate real-time notification
  console.log(`📦 New order created: ${order.orderNumber} - $${order.totalAmount}`);
  
  res.status(201).json({
    success: true,
    order
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'E-commerce Backend API (Mock Mode)',
    version: '1.0.0',
    status: 'Running without database',
    features: [
      'Mock Analytics Data',
      'Real-time Notifications',
      'Order Processing Simulation',
      'Hadoop Analysis Simulation',
      'Socket.io Ready'
    ],
    endpoints: {
      health: '/health',
      analytics: '/api/analytics/realtime',
      notifications: '/api/analytics/notifications',
      hadoop: '/api/analytics/hadoop',
      orders: '/api/orders'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl
  });
});

server.listen(PORT, () => {
  console.log(`🚀 E-commerce Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🎯 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`💡 Running in MOCK MODE - No database required`);
  console.log(`\n📋 Available endpoints:`);
  console.log(`   GET  /health - Server health check`);
  console.log(`   GET  /api/analytics/realtime - Real-time analytics`);
  console.log(`   GET  /api/analytics/notifications - Analytics notifications`);
  console.log(`   POST /api/analytics/hadoop - Trigger Hadoop analysis`);
  console.log(`   GET  /api/analytics/hadoop/:jobId - Get job status`);
  console.log(`   GET  /api/analytics/hadoop/:jobId/results - Get job results`);
  console.log(`   POST /api/orders - Create new order (mock)`);
});
