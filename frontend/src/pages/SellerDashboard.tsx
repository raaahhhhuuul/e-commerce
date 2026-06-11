import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Divider,
  AppBar,
  Toolbar,
  Fab,
  Badge,
  LinearProgress,
  Alert,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Skeleton,
  Tooltip,
  Zoom,
  Slide,
  CardActions,
  CardHeader,
  Switch,
  FormControlLabel,
  Stack,
  Breadcrumbs,
  Link,
  useTheme,
  alpha
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Inventory,
  AttachMoney,
  People,
  Analytics,
  Store,
  Logout,
  Notifications,
  Dashboard,
  PhotoCamera,
  Save,
  Cancel,
  Menu,
  Settings,
  Help,
  AccountCircle,
  Star,
  StarBorder,
  FilterList,
  Search,
  MoreVert,
  Launch,
  Refresh,
  CloudUpload,
  Timeline,
  Assessment,
  LocalShipping,
  Payment,
  Security,
  Speed,
  Insights,
  AutoGraph,
  PieChart,
  BarChart,
  ShowChart,
  Home,
  ChevronLeft,
  ChevronRight,
  ExpandMore,
  ExpandLess,
  FiberManualRecord,
  Circle,
  CheckCircle,
  Warning,
  Error,
  Info
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  ChartTooltip,
  Legend,
  ArcElement
);

interface SellerDashboardProps {
  onLogout: () => void;
}

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sold: number;
  rating: number;
  image: string;
  status: 'active' | 'inactive' | 'out_of_stock';
  dateAdded: string;
}

interface SalesData {
  month: string;
  revenue: number;
  orders: number;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  products: {
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  shippingAddress: string;
  paymentMethod: string;
}

const SellerDashboard: React.FC<SellerDashboardProps> = ({ onLogout }) => {
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    image: '',
    description: ''
  });

  useEffect(() => {
    // Simulate loading state
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [selectedTab]);

  // Mock seller data
  const sellerInfo = {
    name: 'Sarah Wilson',
    email: 'seller@datamart.com',
    storeName: 'Wilson Electronics',
    joinDate: 'January 2023',
    rating: 4.8,
    totalSales: 156780,
    totalOrders: 1234,
    totalProducts: 45
  };

  // Mock orders data
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      products: [
        { name: 'Wireless Bluetooth Headphones', quantity: 1, price: 89.99 }
      ],
      total: 89.99,
      status: 'delivered',
      orderDate: '2024-01-20',
      shippingAddress: '123 Main St, New York, NY 10001',
      paymentMethod: 'Credit Card'
    },
    {
      id: 'ORD-002',
      customerName: 'Emily Johnson',
      customerEmail: 'emily.j@email.com',
      products: [
        { name: 'Smart Fitness Watch', quantity: 1, price: 199.99 },
        { name: 'Portable Phone Charger', quantity: 2, price: 29.99 }
      ],
      total: 259.97,
      status: 'shipped',
      orderDate: '2024-01-19',
      shippingAddress: '456 Oak Ave, Los Angeles, CA 90210',
      paymentMethod: 'PayPal'
    },
    {
      id: 'ORD-003',
      customerName: 'Michael Brown',
      customerEmail: 'mike.brown@email.com',
      products: [
        { name: 'Wireless Bluetooth Headphones', quantity: 2, price: 89.99 }
      ],
      total: 179.98,
      status: 'processing',
      orderDate: '2024-01-18',
      shippingAddress: '789 Pine St, Chicago, IL 60601',
      paymentMethod: 'Credit Card'
    },
    {
      id: 'ORD-004',
      customerName: 'Sarah Davis',
      customerEmail: 'sarah.davis@email.com',
      products: [
        { name: 'Portable Phone Charger', quantity: 1, price: 29.99 }
      ],
      total: 29.99,
      status: 'pending',
      orderDate: '2024-01-17',
      shippingAddress: '321 Elm St, Miami, FL 33101',
      paymentMethod: 'Apple Pay'
    },
    {
      id: 'ORD-005',
      customerName: 'David Wilson',
      customerEmail: 'david.w@email.com',
      products: [
        { name: 'Smart Fitness Watch', quantity: 1, price: 199.99 },
        { name: 'Wireless Bluetooth Headphones', quantity: 1, price: 89.99 }
      ],
      total: 289.98,
      status: 'cancelled',
      orderDate: '2024-01-16',
      shippingAddress: '654 Maple Dr, Seattle, WA 98101',
      paymentMethod: 'Credit Card'
    },
    {
      id: 'ORD-006',
      customerName: 'Lisa Anderson',
      customerEmail: 'lisa.anderson@email.com',
      products: [
        { name: 'Portable Phone Charger', quantity: 3, price: 29.99 }
      ],
      total: 89.97,
      status: 'delivered',
      orderDate: '2024-01-15',
      shippingAddress: '987 Cedar Ln, Boston, MA 02101',
      paymentMethod: 'Debit Card'
    }
  ]);

  // Mock products data
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      category: 'Electronics',
      price: 89.99,
      stock: 25,
      sold: 156,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
      status: 'active',
      dateAdded: '2024-01-15'
    },
    {
      id: '2',
      name: 'Smart Fitness Watch',
      category: 'Electronics',
      price: 199.99,
      stock: 0,
      sold: 89,
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
      status: 'out_of_stock',
      dateAdded: '2024-01-10'
    },
    {
      id: '3',
      name: 'Portable Phone Charger',
      category: 'Electronics',
      price: 29.99,
      stock: 50,
      sold: 234,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300',
      status: 'active',
      dateAdded: '2024-01-05'
    }
  ]);

  // Mock sales data
  const salesData: SalesData[] = [
    { month: 'Jan', revenue: 12500, orders: 85 },
    { month: 'Feb', revenue: 15800, orders: 102 },
    { month: 'Mar', revenue: 18200, orders: 124 },
    { month: 'Apr', revenue: 16900, orders: 115 },
    { month: 'May', revenue: 21300, orders: 145 },
    { month: 'Jun', revenue: 19800, orders: 135 }
  ];

  const revenueChartData = {
    labels: salesData.map(d => d.month),
    datasets: [
      {
        label: 'Revenue (₹)',
        data: salesData.map(d => d.revenue),
        borderColor: '#ff9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const ordersChartData = {
    labels: salesData.map(d => d.month),
    datasets: [
      {
        label: 'Orders',
        data: salesData.map(d => d.orders),
        backgroundColor: 'rgba(255, 152, 0, 0.8)',
        borderColor: '#ff9800',
        borderWidth: 1,
        borderRadius: 8,
      }
    ]
  };

  const categoryData = {
    labels: ['Electronics', 'Accessories', 'Gadgets'],
    datasets: [
      {
        data: [65, 25, 10],
        backgroundColor: ['#ff9800', '#34e89e', '#2196f3'],
        borderWidth: 0,
      }
    ]
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.price || !newProduct.stock) {
      return;
    }

    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      category: newProduct.category,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      sold: 0,
      rating: 0,
      image: newProduct.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300',
      status: 'active',
      dateAdded: new Date().toISOString().split('T')[0]
    };

    setProducts([...products, product]);
    setNewProduct({ name: '', category: '', price: '', stock: '', image: '', description: '' });
    setShowAddProduct(false);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      stock: product.stock.toString(),
      image: product.image,
      description: ''
    });
  };

  const handleUpdateProduct = () => {
    if (!editingProduct) return;

    const updatedProducts = products.map(p => 
      p.id === editingProduct.id 
        ? {
            ...p,
            name: newProduct.name,
            category: newProduct.category,
            price: parseFloat(newProduct.price),
            stock: parseInt(newProduct.stock),
            image: newProduct.image || p.image
          }
        : p
    );

    setProducts(updatedProducts);
    setEditingProduct(null);
    setNewProduct({ name: '', category: '', price: '', stock: '', image: '', description: '' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      case 'pending': return 'default';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle />;
      case 'shipped': return <LocalShipping />;
      case 'processing': return <Timeline />;
      case 'pending': return <Circle />;
      case 'cancelled': return <Error />;
      default: return <Circle />;
    }
  };

  const filteredOrders = orders.filter(order => 
    orderStatusFilter === 'all' || order.status === orderStatusFilter
  );

  const renderOrders = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Order Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Filter by Status</InputLabel>
            <Select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              label="Filter by Status"
            >
              <MenuItem value="all">All Orders</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="processing">Processing</MenuItem>
              <MenuItem value="shipped">Shipped</MenuItem>
              <MenuItem value="delivered">Delivered</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {filteredOrders.map((order, index) => (
          <Grid item xs={12} key={order.id}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card sx={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                '&:hover': {
                  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        Order #{order.id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(order.orderDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </Typography>
                    </Box>
                    <Chip
                      icon={getStatusIcon(order.status)}
                      label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      color={getStatusColor(order.status) as any}
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Customer Information
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, mr: 2, bgcolor: '#ff9800' }}>
                          {order.customerName.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {order.customerName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {order.customerEmail}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Products
                      </Typography>
                      {order.products.map((product, idx) => (
                        <Box key={idx} sx={{ mb: 1 }}>
                          <Typography variant="body2">
                            {product.quantity}x {product.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ₹{product.price} each
                          </Typography>
                        </Box>
                      ))}
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Order Details
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Total: ₹{order.total}</strong>
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        Payment: {order.paymentMethod}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {order.shippingAddress}
                      </Typography>
                    </Grid>
                  </Grid>

                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}>
                    <Tooltip title="View Details">
                      <IconButton size="small">
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Print Invoice">
                      <IconButton size="small">
                        <Launch />
                      </IconButton>
                    </Tooltip>
                    {order.status === 'pending' && (
                      <Button
                        size="small"
                        variant="contained"
                        sx={{
                          background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
                          textTransform: 'none'
                        }}
                      >
                        Process Order
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {filteredOrders.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <LocalShipping sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No orders found for the selected filter
          </Typography>
        </Box>
      )}
    </Box>
  );

  const renderOverview = () => (
    <Grid container spacing={3}>
      {/* Enhanced Stats Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
          <Card sx={{ 
            background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
            color: 'white',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            '&:hover': {
              boxShadow: '0 20px 40px rgba(255, 152, 0, 0.3)',
              '& .card-icon': {
                transform: 'scale(1.1) rotate(5deg)',
              },
              '& .trend-indicator': {
                transform: 'translateX(5px)',
              }
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
            },
            '&:hover::before': {
              opacity: 1,
            }
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                      ₹{sellerInfo.totalSales.toLocaleString()}
                    </Typography>
                  </motion.div>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Revenue
                  </Typography>
                </Box>
                <motion.div
                  className="card-icon"
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <AttachMoney sx={{ fontSize: 40, opacity: 0.8 }} />
                </motion.div>
              </Box>
              <motion.div
                className="trend-indicator"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                  <TrendingUp sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="body2">+12.5% from last month</Typography>
                </Box>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
        >
          <Card sx={{ 
            background: 'linear-gradient(135deg, #34e89e 0%, #2dd284 100%)',
            color: 'white',
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            '&:hover': {
              boxShadow: '0 20px 40px rgba(52, 232, 158, 0.3)',
              '& .card-icon': {
                transform: 'scale(1.1) rotate(-5deg)',
              },
              '& .trend-indicator': {
                transform: 'translateX(5px)',
              }
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
            },
            '&:hover::before': {
              opacity: 1,
            }
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                      {sellerInfo.totalOrders}
                    </Typography>
                  </motion.div>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Orders
                  </Typography>
                </Box>
                <motion.div
                  className="card-icon"
                  initial={{ rotate: 10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <ShoppingCart sx={{ fontSize: 40, opacity: 0.8 }} />
                </motion.div>
              </Box>
              <motion.div
                className="trend-indicator"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                  <TrendingUp sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="body2">+8.2% from last month</Typography>
                </Box>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card sx={{ 
            background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
            color: 'white',
            height: '100%'
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                    {sellerInfo.totalProducts}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Active Products
                  </Typography>
                </Box>
                <Inventory sx={{ fontSize: 40, opacity: 0.8 }} />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                <TrendingUp sx={{ fontSize: 16, mr: 0.5 }} />
                <Typography variant="body2">3 new this month</Typography>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card sx={{ 
            background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)',
            color: 'white',
            height: '100%'
          }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                    {sellerInfo.rating}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Store Rating
                  </Typography>
                </Box>
                <People sx={{ fontSize: 40, opacity: 0.8 }} />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                <TrendingUp sx={{ fontSize: 16, mr: 0.5 }} />
                <Typography variant="body2">Based on 234 reviews</Typography>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Grid>

      {/* Enhanced Charts */}
      <Grid item xs={12} md={8}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
        >
          <Card sx={{ 
            background: 'rgba(26, 26, 46, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: 4,
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            '&:hover': {
              boxShadow: '0 25px 80px rgba(0,0,0,0.15)',
            }
          }}>
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffffff' }}>
                    Revenue Trend
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="View Details">
                      <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Export Data">
                      <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                        <Launch />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              }
              sx={{ pb: 1 }}
            />
            <CardContent sx={{ pt: 0 }}>
              <Line 
                data={{
                  ...revenueChartData,
                  datasets: [{
                    ...revenueChartData.datasets[0],
                    borderColor: '#ff9800',
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    borderWidth: 4,
                    pointBackgroundColor: '#ff9800',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    tension: 0.4,
                  }]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      titleColor: '#fff',
                      bodyColor: '#fff',
                      borderColor: '#ff9800',
                      borderWidth: 1,
                      cornerRadius: 8,
                      displayColors: false,
                    }
                  },
                  scales: {
                    x: {
                      grid: {
                        display: false,
                      },
                      ticks: {
                        color: '#666',
                        font: { weight: 600 }
                      }
                    },
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: 'rgba(0,0,0,0.05)',
                      },
                      ticks: {
                        color: '#666',
                        font: { weight: 600 },
                        callback: function(value) {
                          return '₹' + value.toLocaleString();
                        }
                      }
                    }
                  },
                  interaction: {
                    intersect: false,
                    mode: 'index',
                  },
                }}
                height={280}
              />
            </CardContent>
          </Card>
        </motion.div>
      </Grid>

      <Grid item xs={12} md={4}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Sales by Category
              </Typography>
              <Doughnut 
                data={categoryData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom'
                    }
                  }
                }}
                height={300}
              />
            </CardContent>
          </Card>
        </motion.div>
      </Grid>
    </Grid>
  );

  const renderProducts = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Product Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setShowAddProduct(true)}
          sx={{
            background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
            textTransform: 'none',
            fontWeight: 600
          }}
        >
          Add New Product
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Stock</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Sold</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{ display: 'contents' }}
              >
                <TableRow hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar
                        src={product.image}
                        sx={{ width: 50, height: 50, mr: 2, borderRadius: 2 }}
                      />
                      <Box>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {product.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Added: {product.dateAdded}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#ff9800' }}>
                    ₹{product.price}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.stock}
                      color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{product.sold}</TableCell>
                  <TableCell>
                    <Chip
                      label={product.status.replace('_', ' ')}
                      color={
                        product.status === 'active' ? 'success' :
                        product.status === 'inactive' ? 'default' : 'error'
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={() => handleEditProduct(product)}
                      sx={{ mr: 1 }}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteProduct(product.id)}
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              </motion.div>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderAnalytics = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Monthly Orders
            </Typography>
            <Bar 
              data={ordersChartData}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false }
                }
              }}
            />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Performance Metrics
            </Typography>
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Conversion Rate</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>3.2%</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={32} 
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
            
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Customer Satisfaction</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>4.8/5</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={96} 
                sx={{ height: 8, borderRadius: 4 }}
                color="success"
              />
            </Box>

            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Return Rate</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>1.2%</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={12} 
                sx={{ height: 8, borderRadius: 4 }}
                color="error"
              />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Alert severity="info" sx={{ borderRadius: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Insights & Recommendations
          </Typography>
          <Typography variant="body2">
            • Your electronics category is performing exceptionally well with 65% of total sales
            <br />
            • Consider restocking "Smart Fitness Watch" - it's currently out of stock but has good demand
            <br />
            • Your customer satisfaction rate of 4.8/5 is excellent - keep up the great service!
          </Typography>
        </Alert>
      </Grid>
    </Grid>
  );

  const sidebarWidth = 280;

  const renderSidebar = () => (
    <Drawer
      variant="persistent"
      anchor="left"
      open={sidebarOpen}
      sx={{
        width: sidebarOpen ? sidebarWidth : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: sidebarWidth,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 245, 230, 0.98) 100%)',
          backdropFilter: 'blur(20px)',
          borderRight: '2px solid rgba(255, 152, 0, 0.2)',
          boxShadow: '4px 0 20px rgba(255, 152, 0, 0.15)',
          position: 'relative',
          zIndex: 10
        }
      }}
    >
      <Box sx={{ p: 3, borderBottom: '2px solid rgba(255, 152, 0, 0.2)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{ 
              width: 50, 
              height: 50, 
              mr: 2,
              background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
              boxShadow: '0 8px 25px rgba(255, 152, 0, 0.4)',
              fontWeight: 700,
              fontSize: '1.5rem'
            }}
          >
            S
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a2e' }}>
              Sarah Wilson
            </Typography>
            <Typography variant="body2" sx={{ color: '#ff9800', fontWeight: 600 }}>
              Premium Seller
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Star sx={{ color: '#ffc107', fontSize: 18 }} />
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#666' }}>
            {sellerInfo.rating} Rating
          </Typography>
        </Box>
      </Box>

      <List sx={{ px: 2, py: 1 }}>
        {[
          { id: 'overview', label: 'Dashboard', icon: <Dashboard />, color: '#ff9800' },
          { id: 'products', label: 'Products', icon: <Inventory />, color: '#f57c00' },
          { id: 'orders', label: 'Orders', icon: <LocalShipping />, color: '#ff6f00' },
          { id: 'analytics', label: 'Analytics', icon: <Analytics />, color: '#ef6c00' }
        ].map((item) => (
          <ListItemButton
            key={item.id}
            selected={selectedTab === item.id}
            onClick={() => setSelectedTab(item.id)}
            sx={{
              borderRadius: 2,
              mb: 1,
              '&.Mui-selected': {
                background: `linear-gradient(135deg, rgba(255, 152, 0, 0.15) 0%, rgba(255, 152, 0, 0.25) 100%)`,
                borderLeft: `4px solid ${item.color}`,
                boxShadow: `0 4px 15px rgba(255, 152, 0, 0.3)`,
                '& .MuiListItemIcon-root': {
                  color: item.color
                },
                '& .MuiListItemText-primary': {
                  color: '#1a1a2e',
                  fontWeight: 700
                }
              },
              '&:hover': {
                background: `linear-gradient(135deg, rgba(255, 152, 0, 0.1) 0%, rgba(255, 152, 0, 0.15) 100%)`,
                '& .MuiListItemIcon-root': {
                  color: item.color,
                  transform: 'scale(1.1)'
                },
                '& .MuiListItemText-primary': {
                  color: '#1a1a2e'
                }
              },
              '& .MuiTypography-root': { 
                fontWeight: selectedTab === item.id ? 600 : 400,
                color: selectedTab === item.id ? item.color : 'text.primary'
              }
            }}
          >
            <ListItemIcon sx={{ color: selectedTab === item.id ? item.color : '#666' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.label}
              sx={{ 
                '& .MuiTypography-root': { 
                  fontWeight: selectedTab === item.id ? 700 : 500,
                  color: selectedTab === item.id ? '#1a1a2e' : '#666'
                }
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fff5e6 0%, #ffe0b2 50%, #ffcc80 100%)',
        display: 'flex',
        position: 'relative'
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          zIndex: 0,
          overflow: 'hidden',
          pointerEvents: 'none'
        }}
      >
        {[...Array(15)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: Math.random() * 200 + 50,
              height: Math.random() * 200 + 50,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(255,152,0,${Math.random() * 0.3}) 0%, transparent 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              '@keyframes float': {
                '0%, 100%': { transform: 'translate(0, 0)' },
                '50%': { transform: `translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px)` }
              }
            }}
          />
        ))}
      </Box>

      {renderSidebar()}
      
      <Box sx={{ 
        flexGrow: 1,
        transition: 'all 0.3s ease',
        minHeight: '100vh',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Enhanced Header */}
        <AppBar 
          position="sticky" 
          elevation={0}
          sx={{ 
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 4px 20px rgba(255, 152, 0, 0.15)',
            color: '#1a1a2e',
            borderBottom: '2px solid rgba(255, 152, 0, 0.2)',
            zIndex: 10
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                sx={{ mr: 2, color: '#ff9800' }}
              >
                <Menu />
              </IconButton>
              
              <Breadcrumbs sx={{ color: '#666' }}>
                <Link underline="hover" color="inherit" sx={{ display: 'flex', alignItems: 'center', '&:hover': { color: '#ff9800' } }}>
                  <Home sx={{ mr: 0.5, fontSize: 16 }} />
                  Dashboard
                </Link>
                <Typography sx={{ textTransform: 'capitalize', color: '#ff9800', fontWeight: 600 }}>
                  {selectedTab}
                </Typography>
              </Breadcrumbs>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Tooltip title="Refresh Data">
                <IconButton 
                  onClick={() => setLoading(true)}
                  sx={{ 
                    color: '#666',
                    '&:hover': { 
                      color: '#ff9800',
                      background: 'rgba(255, 152, 0, 0.1)'
                    }
                  }}
                >
                  <Refresh />
                </IconButton>
              </Tooltip>
              
              <Tooltip title="Notifications">
                <IconButton
                  sx={{ 
                    color: '#666',
                    '&:hover': { 
                      color: '#ff9800',
                      background: 'rgba(255, 152, 0, 0.1)'
                    }
                  }}
                >
                  <Badge badgeContent={3} color="error">
                    <Notifications />
                  </Badge>
                </IconButton>
              </Tooltip>
              
              <Tooltip title="Account Settings">
                <IconButton
                  sx={{ 
                    color: '#666',
                    '&:hover': { 
                      color: '#ff9800',
                      background: 'rgba(255, 152, 0, 0.1)'
                    }
                  }}
                >
                  <AccountCircle />
                </IconButton>
              </Tooltip>
              
              <Button
                variant="outlined"
                startIcon={<Logout />}
                onClick={onLogout}
                sx={{
                  borderColor: '#ff9800',
                  color: '#ff9800',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#f57c00',
                    background: 'rgba(255, 152, 0, 0.1)'
                  }
                }}
              >
                Logout
              </Button>
            </Box>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {loading ? (
                <Grid container spacing={3}>
                  {[1, 2, 3, 4].map((i) => (
                    <Grid item xs={12} sm={6} md={3} key={i}>
                      <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 2 }} />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <>
                  {selectedTab === 'overview' && renderOverview()}
                  {selectedTab === 'products' && renderProducts()}
                  {selectedTab === 'orders' && renderOrders()}
                  {selectedTab === 'analytics' && renderAnalytics()}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </Container>
      </Box>

      {/* Add/Edit Product Dialog */}
      <Dialog
        open={showAddProduct || editingProduct !== null}
        onClose={() => {
          setShowAddProduct(false);
          setEditingProduct(null);
          setNewProduct({ name: '', category: '', price: '', stock: '', image: '', description: '' });
        }}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
          color: 'white'
        }}>
          {editingProduct ? 'Edit Product' : 'Add New Product'}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  label="Category"
                >
                  <MenuItem value="Electronics">Electronics</MenuItem>
                  <MenuItem value="Accessories">Accessories</MenuItem>
                  <MenuItem value="Gadgets">Gadgets</MenuItem>
                  <MenuItem value="Home">Home</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Price ($)"
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Stock Quantity"
                type="number"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Image URL"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => {
              setShowAddProduct(false);
              setEditingProduct(null);
              setNewProduct({ name: '', category: '', price: '', stock: '', image: '', description: '' });
            }}
            startIcon={<Cancel />}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
            startIcon={<Save />}
            sx={{
              background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
              textTransform: 'none'
            }}
          >
            {editingProduct ? 'Update Product' : 'Add Product'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SellerDashboard;
