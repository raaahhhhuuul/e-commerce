import React, { useState, useEffect } from 'react';
import { Box, Grid, Typography, Paper, CircularProgress } from '@mui/material';
import { 
  AttachMoney, 
  ShoppingCart, 
  People, 
  TrendingUp,
  Storage,
  Speed
} from '@mui/icons-material';
import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';
import { analyticsAPI } from '../services/api';
import { AnalyticsMetrics } from '../types';
import { motion } from 'framer-motion';
import { formatIndianCurrency } from '../utils/formatCurrency';

const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<AnalyticsMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  // Sample data for charts
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [65000, 78000, 85000, 92000, 88000, 95000],
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const categoryData = {
    labels: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'],
    datasets: [
      {
        label: 'Sales by Category',
        data: [35, 25, 15, 15, 10],
        backgroundColor: [
          '#2196f3',
          '#4caf50',
          '#ff9800',
          '#9c27b0',
          '#f44336'
        ],
        borderWidth: 0,
      },
    ],
  };

  const ordersData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Daily Orders',
        data: [120, 150, 180, 200, 160, 140, 110],
        backgroundColor: 'rgba(76, 175, 80, 0.8)',
        borderColor: '#4caf50',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate API call with sample data
        setTimeout(() => {
          setMetrics({
            totalRevenue: 485000,
            totalOrders: 1250,
            totalCustomers: 890,
            averageOrderValue: 388,
            conversionRate: 3.2,
            growthRate: 12.5,
          });
          setLoading(false);
        }, 1500);
      } catch (error) {
        console.error('Error fetching metrics:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '60vh' 
        }}
      >
        <CircularProgress size={60} sx={{ color: '#34e89e' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            mb: 3,
            color: '#ffffff',
            fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif'
          }}
        >
          Analytics Dashboard
        </Typography>
      </motion.div>

      {/* Metrics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Revenue"
            value={formatIndianCurrency(metrics?.totalRevenue || 0, 0)}
            change={12.5}
            icon={<AttachMoney />}
            color="#34e89e"
            index={0}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Orders"
            value={metrics?.totalOrders || 0}
            change={8.3}
            icon={<ShoppingCart />}
            color="#0f3443"
            index={1}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Customers"
            value={metrics?.totalCustomers || 0}
            change={15.2}
            icon={<People />}
            color="#52e8a3"
            index={2}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Avg Order Value"
            value={formatIndianCurrency(metrics?.averageOrderValue || 0, 2)}
            change={-2.1}
            icon={<TrendingUp />}
            color="#2dd284"
            index={3}
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <ChartCard
            title="Revenue Trends"
            type="line"
            data={revenueData}
            height={350}
            index={0}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <ChartCard
            title="Sales by Category"
            type="doughnut"
            data={categoryData}
            height={350}
            index={1}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="Daily Orders"
            type="bar"
            data={ordersData}
            height={300}
            index={2}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Paper 
              sx={{ 
                p: 3,
                background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                borderRadius: 3,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                height: 350,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Storage sx={{ fontSize: 80, color: '#ffffff', mb: 2 }} />
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600,
                  mb: 2,
                  textAlign: 'center',
                  color: '#ffffff'
                }}
              >
                Hadoop Big Data Processing
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: '#ffffff',
                  textAlign: 'center',
                  mb: 2
                }}
              >
                Processing large datasets using MapReduce algorithms for advanced analytics
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Speed sx={{ color: '#4caf50' }} />
                <Typography sx={{ color: '#4caf50', fontWeight: 600 }}>
                  System Ready
                </Typography>
              </Box>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
