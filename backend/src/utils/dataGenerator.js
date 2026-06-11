const moment = require('moment');
const _ = require('lodash');

const generateSampleData = {
  sales: (count) => {
    const categories = ['Electronics', 'Fashion', 'Home', 'Sports', 'Books', 'Beauty'];
    const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Africa'];
    const sales = [];

    for (let i = 0; i < count; i++) {
      const date = moment().subtract(Math.floor(Math.random() * 365), 'days');
      sales.push({
        id: `sale_${i + 1}`,
        date: date.toDate(),
        revenue: Math.floor(Math.random() * 10000) + 100,
        orders: Math.floor(Math.random() * 50) + 1,
        customerId: `customer_${Math.floor(Math.random() * 500) + 1}`,
        category: categories[Math.floor(Math.random() * categories.length)],
        region: regions[Math.floor(Math.random() * regions.length)],
        productId: `product_${Math.floor(Math.random() * 1000) + 1}`,
        sellerId: `seller_${Math.floor(Math.random() * 100) + 1}`
      });
    }

    return sales;
  },

  customers: (count) => {
    const segments = ['new', 'returning', 'vip', 'inactive'];
    const customers = [];

    for (let i = 0; i < count; i++) {
      customers.push({
        id: `customer_${i + 1}`,
        name: `Customer ${i + 1}`,
        email: `customer${i + 1}@example.com`,
        segment: segments[Math.floor(Math.random() * segments.length)],
        totalSpent: Math.floor(Math.random() * 5000) + 100,
        orderCount: Math.floor(Math.random() * 20) + 1,
        lastOrderDate: moment().subtract(Math.floor(Math.random() * 90), 'days').toDate(),
        region: ['North America', 'Europe', 'Asia Pacific', 'Latin America'][Math.floor(Math.random() * 4)]
      });
    }

    return customers;
  },

  sessions: (count) => {
    const sessions = [];

    for (let i = 0; i < count; i++) {
      sessions.push({
        id: `session_${i + 1}`,
        userId: `user_${Math.floor(Math.random() * 500) + 1}`,
        startTime: moment().subtract(Math.floor(Math.random() * 30), 'days').toDate(),
        duration: Math.floor(Math.random() * 3600) + 60, // 1 minute to 1 hour
        pageViews: Math.floor(Math.random() * 20) + 1,
        converted: Math.random() > 0.7, // 30% conversion rate
        device: ['desktop', 'mobile', 'tablet'][Math.floor(Math.random() * 3)],
        browser: ['Chrome', 'Firefox', 'Safari', 'Edge'][Math.floor(Math.random() * 4)],
        region: ['North America', 'Europe', 'Asia Pacific', 'Latin America'][Math.floor(Math.random() * 4)]
      });
    }

    return sessions;
  }
};

module.exports = { generateSampleData };

