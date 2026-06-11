import React, { useState } from 'react';
import { 
  Box, 
  Grid, 
  Typography, 
  Paper, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  TextField
} from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { FileDownload, FilterList } from '@mui/icons-material';
import ChartCard from '../components/ChartCard';
import { motion } from 'framer-motion';

const SalesReport: React.FC = () => {
  const [dateRange, setDateRange] = useState('30d');
  const [category, setCategory] = useState('all');
  const [region, setRegion] = useState('all');

  // Sample sales data
  const salesData = [
    { id: 1, date: '2024-08-20', product: 'iPhone 15', category: 'Electronics', region: 'North America', revenue: 1299, orders: 15 },
    { id: 2, date: '2024-08-20', product: 'Nike Air Max', category: 'Clothing', region: 'Europe', revenue: 899, orders: 8 },
    { id: 3, date: '2024-08-19', product: 'MacBook Pro', category: 'Electronics', region: 'Asia', revenue: 2499, orders: 12 },
    { id: 4, date: '2024-08-19', product: 'Adidas Hoodie', category: 'Clothing', region: 'North America', revenue: 599, orders: 20 },
    { id: 5, date: '2024-08-18', product: 'Samsung TV', category: 'Electronics', region: 'Europe', revenue: 1899, orders: 6 },
  ];

  const monthlySalesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Monthly Sales ($)',
        data: [85000, 92000, 78000, 95000, 88000, 102000, 96000, 110000],
        backgroundColor: 'rgba(76, 175, 80, 0.8)',
        borderColor: '#4caf50',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const topProductsData = {
    labels: ['iPhone 15', 'MacBook Pro', 'Samsung TV', 'Nike Air Max', 'AirPods Pro'],
    datasets: [
      {
        label: 'Product Sales',
        data: [35, 28, 22, 18, 15],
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
            Sales Reports
          </Typography>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Paper sx={{ 
            p: 3, 
            mb: 3,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(52, 232, 158, 0.1)',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <FilterList sx={{ color: '#34e89e' }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Filters
              </Typography>
            </Box>
            
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Date Range</InputLabel>
                  <Select
                    value={dateRange}
                    label="Date Range"
                    onChange={(e: any) => setDateRange(e.target.value)}
                  >
                    <MenuItem value="7d">Last 7 Days</MenuItem>
                    <MenuItem value="30d">Last 30 Days</MenuItem>
                    <MenuItem value="90d">Last 90 Days</MenuItem>
                    <MenuItem value="1y">Last Year</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={category}
                    label="Category"
                    onChange={(e: any) => setCategory(e.target.value)}
                  >
                    <MenuItem value="all">All Categories</MenuItem>
                    <MenuItem value="electronics">Electronics</MenuItem>
                    <MenuItem value="clothing">Clothing</MenuItem>
                    <MenuItem value="books">Books</MenuItem>
                    <MenuItem value="home">Home & Garden</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Region</InputLabel>
                  <Select
                    value={region}
                    label="Region"
                    onChange={(e: any) => setRegion(e.target.value)}
                  >
                    <MenuItem value="all">All Regions</MenuItem>
                    <MenuItem value="north-america">North America</MenuItem>
                    <MenuItem value="europe">Europe</MenuItem>
                    <MenuItem value="asia">Asia</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6} md={2}>
                <Button
                  variant="contained"
                  startIcon={<FileDownload />}
                  sx={{
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                    height: 40,
                  }}
                >
                  Export
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>

        {/* Charts */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} lg={8}>
            <ChartCard
              title="Monthly Sales Performance"
              type="bar"
              data={monthlySalesData}
              height={350}
              index={0}
            />
          </Grid>
          <Grid item xs={12} lg={4}>
            <ChartCard
              title="Top Products"
              type="doughnut"
              data={topProductsData}
              height={350}
              index={1}
            />
          </Grid>
        </Grid>

        {/* Sales Table */}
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
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Detailed Sales Data
              </Typography>
            </Box>
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Product</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Sales</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Revenue</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Growth</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Orders</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {salesData.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>{row.date}</TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>{row.product}</TableCell>
                      <TableCell>{row.category}</TableCell>
                      <TableCell>{row.region}</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#34e89e' }}>
                        ₹{row.revenue.toLocaleString()}
                      </TableCell>
                      <TableCell>{row.orders}</TableCell>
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

export default SalesReport;
