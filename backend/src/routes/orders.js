const express = require('express');
const { body, validationResult } = require('express-validator');
const { Order, Product, User } = require('../models');
const { Op } = require('sequelize');

const router = express.Router();

// @desc    Create a new order
// @route   POST /api/orders
// @access  Public
router.post('/', [
  body('user_id').isInt().withMessage('Valid user_id is required'),
  body('product_id').isInt().withMessage('Valid product_id is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('payment_method').optional().isString(),
  body('shipping_address').optional().isString()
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

    const { user_id, product_id, quantity, payment_method, shipping_address } = req.body;

    // Check if product exists and has enough stock
    const product = await Product.findByPk(product_id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock',
        available: product.stock
      });
    }

    // Calculate total price
    const total_price = (parseFloat(product.price) * quantity).toFixed(2);

    // Create order
    const order = await Order.create({
      user_id,
      product_id,
      quantity,
      total_price,
      payment_method,
      shipping_address,
      status: 'pending',
      order_date: new Date()
    });

    // Update product stock
    await product.update({
      stock: product.stock - quantity
    });

    // Fetch complete order details with associations
    const completeOrder = await Order.findByPk(order.order_id, {
      include: [
        { model: User, as: 'user', attributes: ['user_id', 'name', 'email'] },
        { model: Product, as: 'product', attributes: ['product_id', 'name', 'price', 'category', 'image_url'] }
      ]
    });

    // Emit real-time event to admin dashboard via Socket.io
    const io = req.app.get('io');
    io.to('admin-room').emit('new-order', {
      order: completeOrder,
      timestamp: new Date().toISOString(),
      message: `New order #${order.order_id} received from ${completeOrder.user.name}`
    });

    // Also emit analytics update
    io.to('admin-room').emit('analytics-update', {
      type: 'new_order',
      timestamp: new Date().toISOString()
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order: completeOrder
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    });
  }
});

// @desc    Get all orders with filters
// @route   GET /api/orders
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { user_id, status, limit = 50, offset = 0 } = req.query;

    const where = {};
    if (user_id) where.user_id = user_id;
    if (status) where.status = status;

    const orders = await Order.findAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['user_id', 'name', 'email'] },
        { model: Product, as: 'product', attributes: ['product_id', 'name', 'price', 'category', 'image_url'] }
      ],
      order: [['order_date', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    const total = await Order.count({ where });

    res.json({
      success: true,
      orders,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: total > parseInt(offset) + parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user' },
        { model: Product, as: 'product' }
      ]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
});

// @desc    Update order status
// @route   PATCH /api/orders/:id/status
// @access  Public
router.patch('/:id/status', [
  body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled']).withMessage('Invalid status')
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

    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    await order.update({ status: req.body.status });

    // Emit status update to admin dashboard
    const io = req.app.get('io');
    io.to('admin-room').emit('order-status-update', {
      order_id: order.order_id,
      status: req.body.status,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Order status updated',
      order
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status'
    });
  }
});

// @desc    Get recent orders (for admin dashboard)
// @route   GET /api/orders/recent/:limit
// @access  Public
router.get('/recent/:limit', async (req, res) => {
  try {
    const limit = parseInt(req.params.limit) || 10;

    const orders = await Order.findAll({
      include: [
        { model: User, as: 'user', attributes: ['user_id', 'name', 'email'] },
        { model: Product, as: 'product', attributes: ['product_id', 'name', 'price', 'category'] }
      ],
      order: [['order_date', 'DESC']],
      limit
    });

    res.json({
      success: true,
      orders
    });
  } catch (error) {
    console.error('Error fetching recent orders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recent orders'
    });
  }
});

module.exports = router;
