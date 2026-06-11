import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Tab,
  Tabs,
  CircularProgress,
  Alert,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
  IconButton,
  Tooltip,
  Avatar,
  Stack,
  Divider,
  Badge
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Refresh,
  Assessment,
  ShoppingCart,
  People,
  Category,
  Timeline,
  Star,
  LocalOffer,
  PlayArrow,
  AttachMoney,
  ShowChart,
  Inventory,
  PersonOutline,
  CalendarToday,
  ArrowUpward,
  ArrowDownward,
  MoreVert,
  Download,
  Share,
  Notifications
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ComposedChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { formatIndianCurrency } from '../utils/formatCurrency';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const SparkAnalytics: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Data states
  const [salesData, setSalesData] = useState<any>(null);
  const [productData, setProductData] = useState<any>(null);
  const [customerData, setCustomerData] = useState<any>(null);
  const [forecastData, setForecastData] = useState<any>(null);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [sales, products, customers, forecast, dashboard] = await Promise.all([
        axios.get(`${API_BASE}/spark/sales-analytics`).catch(() => ({ data: null })),
        axios.get(`${API_BASE}/spark/product-analytics`).catch(() => ({ data: null })),
        axios.get(`${API_BASE}/spark/customer-analytics`).catch(() => ({ data: null })),
        axios.get(`${API_BASE}/spark/sales-forecasting`).catch(() => ({ data: null })),
        axios.get(`${API_BASE}/spark/dashboard`).catch(() => ({ data: null }))
      ]);

      setSalesData(sales.data?.data);
      setProductData(products.data?.data);
      setCustomerData(customers.data?.data);
      setForecastData(forecast.data?.data);
      setDashboardData(dashboard.data?.dashboard);
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const runSparkJobs = async () => {
    setRunning(true);
    setError(null);
    
    try {
      await axios.post(`${API_BASE}/spark/run-analytics`);
      
      // Wait a bit then reload data
      setTimeout(() => {
        loadAllData();
        setRunning(false);
      }, 5000);
    } catch (err: any) {
      setError(err.message || 'Failed to run Spark jobs');
      setRunning(false);
    }
  };

  const MetricCard = ({ title, value, change, icon, color }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card sx={{ 
        height: '100%',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `1px solid ${color}30`
      }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {title}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: color, mb: 1 }}>
                {value}
              </Typography>
              {change !== undefined && (
                <Chip
                  icon={change >= 0 ? <TrendingUp /> : <TrendingDown />}
                  label={`${change >= 0 ? '+' : ''}${change}%`}
                  size="small"
                  color={change >= 0 ? 'success' : 'error'}
                  sx={{ fontWeight: 600 }}
                />
              )}
            </Box>
            <Box sx={{ 
              p: 1.5, 
              borderRadius: 2, 
              bgcolor: `${color}20`,
              color: color
            }}>
              {icon}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ mt: 3 }}>
            Loading Spark Analytics...
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            ⚡ Apache Spark Analytics
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Real-time big data analytics powered by Apache Spark MLlib
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={loadAllData}
            disabled={running}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={running ? <CircularProgress size={20} /> : <PlayArrow />}
            onClick={runSparkJobs}
            disabled={running}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
              }
            }}
          >
            {running ? 'Running...' : 'Run Spark Jobs'}
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="warning" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {running && (
        <Box sx={{ mb: 3 }}>
          <Alert severity="info" icon={<CircularProgress size={20} />}>
            Spark jobs are running... This may take a few minutes.
          </Alert>
          <LinearProgress sx={{ mt: 1 }} />
        </Box>
      )}

      {/* Dashboard Overview */}
      {dashboardData && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Total Revenue"
              value={formatIndianCurrency(dashboardData.sales?.total_revenue || 0, 0)}
              change={12.5}
              icon={<TrendingUp />}
              color="#10b981"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Total Orders"
              value={(dashboardData.sales?.total_orders || 0).toLocaleString()}
              change={8.3}
              icon={<ShoppingCart />}
              color="#3b82f6"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Avg Order Value"
              value={formatIndianCurrency(dashboardData.sales?.avg_order_value || 0, 2)}
              change={-2.1}
              icon={<Assessment />}
              color="#f59e0b"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Active Customers"
              value={(dashboardData.customers?.top_customers?.length || 0).toLocaleString()}
              change={15.7}
              icon={<People />}
              color="#8b5cf6"
            />
          </Grid>
        </Grid>
      )}

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab icon={<Timeline />} label="Sales Analytics" />
          <Tab icon={<Category />} label="Product Performance" />
          <Tab icon={<People />} label="Customer Insights" />
          <Tab icon={<TrendingUp />} label="Sales Forecasting" />
        </Tabs>
      </Card>

      {/* Sales Analytics Tab */}
      <TabPanel value={tabValue} index={0}>
        {salesData ? (
          <Grid container spacing={3}>
            {/* Daily Revenue Trend */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    📈 Daily Revenue Trend (Last 30 Days)
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={salesData.trends?.daily?.slice(-30) || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Revenue by Status */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    📊 Revenue by Order Status
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={salesData.metrics?.by_status || []}
                        dataKey="revenue"
                        nameKey="status"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {(salesData.metrics?.by_status || []).map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Hourly Patterns */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    ⏰ Sales by Hour of Day
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData.hourly_patterns || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Bar dataKey="revenue" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Alert severity="info">No sales analytics data available. Run Spark jobs to generate data.</Alert>
        )}
      </TabPanel>

      {/* Product Performance Tab */}
      <TabPanel value={tabValue} index={1}>
        {productData ? (
          <Grid container spacing={3}>
            {/* Best Performers */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    🏆 Top 10 Best Performing Products
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell align="right">Revenue</TableCell>
                          <TableCell align="right">Orders</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(productData.performance?.best_performers || []).map((product: any, index: number) => (
                          <TableRow key={index}>
                            <TableCell>
                              <Typography variant="body2" noWrap>
                                {product.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {product.category}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2" sx={{ fontWeight: 600, color: '#10b981' }}>
                                {formatIndianCurrency(parseFloat(product.total_revenue), 0)}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">{product.order_count}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Category Performance */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    🏷️ Category Performance
                  </Typography>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={productData.categories || []} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="category" type="category" width={120} />
                      <RechartsTooltip />
                      <Legend />
                      <Bar dataKey="total_revenue" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Trending Products */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    📈 Trending Products
                  </Typography>
                  <Grid container spacing={2}>
                    {(productData.trending || []).slice(0, 6).map((product: any, index: number) => (
                      <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card variant="outlined">
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box>
                                <Typography variant="subtitle2" noWrap>
                                  {product.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {product.category}
                                </Typography>
                              </Box>
                              <Chip
                                label={product.trend_status}
                                size="small"
                                color={product.trend_status?.includes('Hot') ? 'error' : 'success'}
                              />
                            </Box>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                              Trend: <strong>{product.trend_percentage}%</strong>
                            </Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Low Stock Alert */}
            {productData.inventory?.low_stock?.length > 0 && (
              <Grid item xs={12}>
                <Alert severity="warning">
                  <Typography variant="subtitle2" gutterBottom>
                    ⚠️ Low Stock Alert
                  </Typography>
                  <Typography variant="body2">
                    {productData.inventory.low_stock.length} products are running low on stock
                  </Typography>
                </Alert>
              </Grid>
            )}
          </Grid>
        ) : (
          <Alert severity="info">No product analytics data available. Run Spark jobs to generate data.</Alert>
        )}
      </TabPanel>

      {/* Customer Insights Tab */}
      <TabPanel value={tabValue} index={2}>
        {customerData ? (
          <Grid container spacing={3}>
            {/* Top Customers */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    👑 Top Customers by Revenue
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Customer</TableCell>
                          <TableCell align="right">Total Spent</TableCell>
                          <TableCell align="right">Orders</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(customerData.top_customers?.by_revenue || []).slice(0, 10).map((customer: any, index: number) => (
                          <TableRow key={index}>
                            <TableCell>
                              <Typography variant="body2">{customer.name}</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {customer.city}, {customer.state}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2" sx={{ fontWeight: 600, color: '#10b981' }}>
                                {formatIndianCurrency(parseFloat(customer.total_spent), 0)}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">{customer.order_count}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Customer Segmentation */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    🎯 Customer Segmentation (RFM Analysis)
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={customerData.segmentation?.summary || []}
                        dataKey="customer_count"
                        nameKey="segment"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {(customerData.segmentation?.summary || []).map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Purchase Frequency */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    📅 Purchase Frequency Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={customerData.purchase_frequency?.distribution || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="frequency_category" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Bar dataKey="customer_count" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Alert severity="info">No customer analytics data available. Run Spark jobs to generate data.</Alert>
        )}
      </TabPanel>

      {/* Sales Forecasting Tab */}
      <TabPanel value={tabValue} index={3}>
        {forecastData ? (
          <Grid container spacing={3}>
            {/* Forecast Accuracy */}
            {forecastData.accuracy_metrics?.accuracy_percentage && (
              <Grid item xs={12}>
                <Alert severity="success">
                  <Typography variant="subtitle2">
                    🎯 Model Accuracy: {forecastData.accuracy_metrics.accuracy_percentage.toFixed(2)}%
                  </Typography>
                  <Typography variant="body2">
                    RMSE: {forecastData.accuracy_metrics.rmse?.toFixed(4)} | 
                    MAE: {forecastData.accuracy_metrics.mae?.toFixed(4)} | 
                    R²: {forecastData.accuracy_metrics.r2?.toFixed(4)}
                  </Typography>
                </Alert>
              </Grid>
            )}

            {/* Category Forecast */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    🔮 30-Day Category Revenue Forecast
                  </Typography>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={forecastData.category_forecasts?.slice(0, 30) || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="forecast_date" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Line type="monotone" dataKey="predicted_revenue" stroke="#8884d8" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </Grid>

            {/* Top Product Forecasts */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    📊 Product Sales Forecast (Next 7 Days)
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell>Category</TableCell>
                          <TableCell align="right">Predicted Quantity</TableCell>
                          <TableCell align="right">Predicted Revenue</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {forecastData.product_forecasts
                          ?.filter((f: any) => {
                            const date = new Date(f.forecast_date);
                            const now = new Date();
                            const diff = (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
                            return diff >= 0 && diff <= 7;
                          })
                          .slice(0, 10)
                          .map((forecast: any, index: number) => (
                            <TableRow key={index}>
                              <TableCell>{forecast.product_name}</TableCell>
                              <TableCell>{forecast.category}</TableCell>
                              <TableCell align="right">
                                {Math.round(forecast.predicted_quantity)}
                              </TableCell>
                              <TableCell align="right">
                                {formatIndianCurrency(forecast.predicted_revenue, 0)}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Alert severity="info">No forecasting data available. Run Spark jobs to generate predictions.</Alert>
        )}
      </TabPanel>

      {/* Last Updated */}
      {dashboardData && (
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Last updated: {new Date(dashboardData.last_updated).toLocaleString()}
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default SparkAnalytics;
