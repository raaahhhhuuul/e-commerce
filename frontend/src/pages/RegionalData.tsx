import React, { useState } from 'react';
import { 
  Box, 
  Grid, 
  Typography, 
  Paper, 
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip
} from '@mui/material';
import { 
  Public, 
  TrendingUp, 
  LocationOn,
  Assessment
} from '@mui/icons-material';
import ChartCard from '../components/ChartCard';
import MetricCard from '../components/MetricCard';
import { motion } from 'framer-motion';

const RegionalData: React.FC = () => {
  const regionalSalesData = {
    labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa'],
    datasets: [
      {
        label: 'Regional Sales ($)',
        data: [450000, 380000, 320000, 180000, 120000, 80000],
        backgroundColor: [
          '#2196f3',
          '#4caf50',
          '#ff9800',
          '#9c27b0',
          '#f44336',
          '#607d8b'
        ],
        borderWidth: 0,
      },
    ],
  };

  const growthTrendsData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'North America',
        data: [85, 88, 92, 95],
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Europe',
        data: [75, 78, 82, 85],
        borderColor: '#ff9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Asia Pacific',
        data: [65, 70, 75, 80],
        borderColor: '#9c27b0',
        backgroundColor: 'rgba(156, 39, 176, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const marketShareData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Market Share (%)',
        data: [12, 15, 18, 22, 25, 28],
        backgroundColor: 'rgba(76, 175, 80, 0.8)',
        borderColor: '#4caf50',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const regionalData = [
    { region: 'North America', revenue: 450000, orders: 2850, customers: 1890, growth: 12.5, marketShare: 35 },
    { region: 'Europe', revenue: 380000, orders: 2340, customers: 1560, growth: 8.7, marketShare: 28 },
    { region: 'Asia Pacific', revenue: 320000, orders: 1980, customers: 1320, growth: 15.2, marketShare: 22 },
    { region: 'Latin America', revenue: 180000, orders: 1140, customers: 760, growth: 6.8, marketShare: 8 },
    { region: 'Middle East', revenue: 120000, orders: 760, customers: 510, growth: 9.3, marketShare: 5 },
    { region: 'Africa', revenue: 80000, orders: 510, customers: 340, growth: 18.5, marketShare: 2 },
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
          Regional Analysis
        </Typography>
      </motion.div>

      {/* Regional Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Regions"
            value={6}
            change={0}
            icon={<Public />}
            color="#34e89e"
            index={0}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Top Region"
            value="North America"
            change={12.5}
            icon={<LocationOn />}
            color="#0f3443"
            index={1}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Fastest Growing"
            value="Africa"
            change={18.5}
            icon={<TrendingUp />}
            color="#52e8a3"
            index={2}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Global Revenue"
            value="₹1.53M"
            change={11.2}
            icon={<Assessment />}
            color="#2dd284"
            index={3}
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="Regional Sales Distribution"
            type="doughnut"
            data={regionalSalesData}
            height={350}
            index={0}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="Quarterly Growth Trends"
            type="line"
            data={growthTrendsData}
            height={350}
            index={1}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard
            title="Market Share Growth"
            type="bar"
            data={marketShareData}
            height={300}
            index={2}
          />
        </Grid>
      </Grid>

      {/* Regional Data Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Paper sx={{ 
          background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
          borderRadius: 3,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        }}>
          <Box sx={{ p: 3, borderBottom: '1px solid rgba(0, 0, 0, 0.1)' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff' }}>
              Regional Performance Summary
            </Typography>
          </Box>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Region</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Sales</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Growth</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Market Share</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Customers</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Market Share</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {regionalData.map((row, index) => (
                  <TableRow key={row.region} hover>
                    <TableCell sx={{ fontWeight: 600 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocationOn sx={{ fontSize: 16, color: '#34e89e' }} />
                        {row.region}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#34e89e' }}>
                      ₹{row.revenue.toLocaleString()}
                    </TableCell>
                    <TableCell>{row.orders.toLocaleString()}</TableCell>
                    <TableCell>{row.customers.toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip
                        label={`+${row.growth}%`}
                        color={row.growth > 10 ? 'success' : row.growth > 5 ? 'warning' : 'default'}
                        size="small"
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box
                          sx={{
                            width: `${row.marketShare * 2}px`,
                            height: 8,
                            background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                            borderRadius: 4,
                          }}
                        />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {row.marketShare}%
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default RegionalData;
