import React, { useState } from 'react';
import { 
  Box, 
  Grid, 
  Typography, 
  Paper, 
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText
} from '@mui/material';
import { 
  TrendingUp, 
  TrendingDown,
  Inventory,
  Star,
  ShoppingCart,
  Visibility
} from '@mui/icons-material';
import ChartCard from '../components/ChartCard';
import MetricCard from '../components/MetricCard';
import { motion } from 'framer-motion';

const ProductAnalysis: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const productPerformanceData = {
    labels: ['iPhone 15', 'MacBook Pro', 'Samsung TV', 'Nike Shoes', 'AirPods', 'iPad'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [45000, 38000, 32000, 28000, 25000, 22000],
        backgroundColor: 'rgba(76, 175, 80, 0.8)',
        borderColor: '#4caf50',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const categoryTrendsData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Electronics',
        data: [65, 68, 72, 75, 78, 82],
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Clothing',
        data: [45, 48, 52, 55, 58, 62],
        borderColor: '#ff9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Books',
        data: [25, 28, 30, 32, 35, 38],
        borderColor: '#9c27b0',
        backgroundColor: 'rgba(156, 39, 176, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const inventoryData = {
    labels: ['In Stock', 'Low Stock', 'Out of Stock', 'Overstocked'],
    datasets: [
      {
        label: 'Inventory Status',
        data: [65, 20, 8, 7],
        backgroundColor: [
          '#4caf50',
          '#ff9800',
          '#f44336',
          '#2196f3',
        ],
        borderWidth: 0,
      },
    ],
  };

  const topProducts = [
    { name: 'iPhone 15 Pro', revenue: 45000, growth: 15.2, rating: 4.8, orders: 156 },
    { name: 'MacBook Pro M3', revenue: 38000, growth: 12.8, rating: 4.9, orders: 89 },
    { name: 'Samsung 65" QLED', revenue: 32000, growth: -3.2, rating: 4.6, orders: 67 },
    { name: 'Nike Air Max 270', revenue: 28000, growth: 8.5, rating: 4.7, orders: 234 },
    { name: 'AirPods Pro 2', revenue: 25000, growth: 22.1, rating: 4.8, orders: 189 },
  ];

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
          Product Analysis
        </Typography>
      </motion.div>

      {/* Product Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Products"
            value={1247}
            change={5.2}
            icon={<Inventory />}
            color="#34e89e"
            index={0}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Best Seller"
            value="iPhone 15"
            change={15.2}
            icon={<Star />}
            color="#0f3443"
            index={1}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Avg Rating"
            value="4.7"
            change={2.8}
            icon={<TrendingUp />}
            color="#52e8a3"
            index={2}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Low Stock Items"
            value={23}
            change={-12.5}
            icon={<TrendingDown />}
            color="#2dd284"
            index={3}
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <ChartCard
            title="Top Product Performance"
            type="bar"
            data={productPerformanceData}
            height={350}
            index={0}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <ChartCard
            title="Inventory Status"
            type="doughnut"
            data={inventoryData}
            height={350}
            index={1}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <ChartCard
            title="Category Trends"
            type="line"
            data={categoryTrendsData}
            height={350}
            index={2}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Paper sx={{ 
              p: 3,
              background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
              borderRadius: 3,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              height: 398,
            }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#ffffff' }}>
                Top Performing Products
              </Typography>
              
              <List>
                {topProducts.slice(0, 4).map((product, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ 
                        bgcolor: index === 0 ? '#34e89e' : index === 1 ? '#0f3443' : index === 2 ? '#52e8a3' : '#2dd284',
                        width: 32,
                        height: 32,
                        fontSize: 14,
                        fontWeight: 600
                      }}>
                        {index + 1}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {product.name}
                          </Typography>
                          <Chip
                            label={`${product.growth > 0 ? '+' : ''}${product.growth}%`}
                            size="small"
                            color={product.growth > 0 ? 'success' : 'error'}
                            sx={{ fontSize: 10 }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductAnalysis;
