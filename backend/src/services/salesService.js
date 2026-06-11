const moment = require('moment');
const _ = require('lodash');
const { generateSampleData } = require('../utils/dataGenerator');

class SalesService {
  constructor() {
    this.salesData = generateSampleData.sales(1000);
  }

  async getSalesData(filters = {}) {
    let filteredData = [...this.salesData];

    // Apply date range filter
    if (filters.dateRange) {
      const { start, end } = filters.dateRange;
      filteredData = filteredData.filter(item => {
        const itemDate = moment(item.date);
        return itemDate.isBetween(start, end, null, '[]');
      });
    }

    // Apply category filter
    if (filters.category && filters.category.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.category.includes(item.category)
      );
    }

    // Apply region filter
    if (filters.region && filters.region.length > 0) {
      filteredData = filteredData.filter(item => 
        filters.region.includes(item.region)
      );
    }

    // Apply revenue range filter
    if (filters.minRevenue || filters.maxRevenue) {
      filteredData = filteredData.filter(item => {
        const revenue = item.revenue;
        const minCheck = !filters.minRevenue || revenue >= filters.minRevenue;
        const maxCheck = !filters.maxRevenue || revenue <= filters.maxRevenue;
        return minCheck && maxCheck;
      });
    }

    return filteredData;
  }

  async getSalesSummary() {
    const totalRevenue = _.sumBy(this.salesData, 'revenue');
    const totalOrders = _.sumBy(this.salesData, 'orders');
    const totalCustomers = _.uniqBy(this.salesData, 'customerId').length;
    const averageOrderValue = totalRevenue / totalOrders;

    return {
      totalRevenue,
      totalOrders,
      totalCustomers,
      averageOrderValue: Math.round(averageOrderValue * 100) / 100,
      totalProducts: _.uniqBy(this.salesData, 'product').length,
      totalCategories: _.uniqBy(this.salesData, 'category').length
    };
  }

  async getTopProducts(limit = 10) {
    const productSales = _.groupBy(this.salesData, 'product');
    const productStats = Object.keys(productSales).map(product => {
      const sales = productSales[product];
      return {
        product,
        totalRevenue: _.sumBy(sales, 'revenue'),
        totalOrders: _.sumBy(sales, 'orders'),
        averagePrice: _.meanBy(sales, 'revenue'),
        category: sales[0].category
      };
    });

    return _.orderBy(productStats, 'totalRevenue', 'desc').slice(0, limit);
  }

  async getSalesByCategory() {
    const categorySales = _.groupBy(this.salesData, 'category');
    return Object.keys(categorySales).map(category => {
      const sales = categorySales[category];
      return {
        category,
        totalRevenue: _.sumBy(sales, 'revenue'),
        totalOrders: _.sumBy(sales, 'orders'),
        productCount: _.uniqBy(sales, 'product').length
      };
    });
  }

  async getSalesTrends(period = '30d') {
    const days = parseInt(period.replace('d', ''));
    const endDate = moment();
    const startDate = moment().subtract(days, 'days');

    const filteredData = this.salesData.filter(item => {
      const itemDate = moment(item.date);
      return itemDate.isBetween(startDate, endDate, null, '[]');
    });

    const dailySales = _.groupBy(filteredData, item => 
      moment(item.date).format('YYYY-MM-DD')
    );

    const trends = Object.keys(dailySales)
      .sort()
      .map(date => ({
        date,
        revenue: _.sumBy(dailySales[date], 'revenue'),
        orders: _.sumBy(dailySales[date], 'orders'),
        customers: _.uniqBy(dailySales[date], 'customerId').length
      }));

    return trends;
  }
}

module.exports = new SalesService();
