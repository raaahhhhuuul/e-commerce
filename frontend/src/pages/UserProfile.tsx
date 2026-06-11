import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Switch,
  FormControlLabel,
  LinearProgress,
  Badge,
  TextField,
  Tabs,
  Tab,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  ShoppingBag,
  Security,
  Diamond,
  LocationOn,
  Payment,
  Favorite,
  Person,
  Verified,
  Star,
  LocalShipping,
  CreditCard,
  Shield,
  Notifications,
  Lock,
  Home,
  Work,
  Add,
  Edit,
  Delete,
  Logout,
  Settings
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';

interface UserData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  avatar: string;
}

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  items: number;
}

interface UserProfileProps {
  onBack: () => void;
  onLogout: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onBack, onLogout }) => {
  const { currentUser, getOrderHistory } = useUser();
  const [activeView, setActiveView] = useState<string>('main'); // 'main', 'orders', 'security', 'premium', 'addresses', 'payment', 'wishlist'
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    name: 'John Doe',
    email: 'user@datamart.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  });

  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      date: '2024-01-15',
      total: 1299.00,
      status: 'delivered',
      items: 2
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      total: 599.99,
      status: 'shipped',
      items: 1
    },
    {
      id: 'ORD-003',
      date: '2024-01-05',
      total: 2499.00,
      status: 'processing',
      items: 3
    }
  ]);

  const handleInputChange = (field: keyof UserData, value: string) => {
    setUserData((prev: UserData) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const renderMainView = () => (
    <Grid container spacing={3}>
      {/* Your Orders */}
      <Grid item xs={12} md={6} lg={4}>
        <Card 
          sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
            }
          }}
          onClick={() => setActiveView('orders')}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ 
                bgcolor: '#ff6b35', 
                borderRadius: 2, 
                p: 1.5, 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <ShoppingBag sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                Your Orders
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
              Track, return, or buy things again
            </Typography>
            <Button 
              variant="text" 
              sx={{ 
                color: '#34e89e', 
                fontWeight: 600,
                textTransform: 'none',
                p: 0,
                '&:hover': { bgcolor: 'transparent' }
              }}
            >
              View orders →
            </Button>
          </CardContent>
        </Card>
      </Grid>

      {/* Login & Security */}
      <Grid item xs={12} md={6} lg={4}>
        <Card 
          sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
            }
          }}
          onClick={() => setActiveView('security')}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ 
                bgcolor: '#4f46e5', 
                borderRadius: 2, 
                p: 1.5, 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Security sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                Login & security
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
              Edit login, name, and mobile number
            </Typography>
            <Button 
              variant="text" 
              sx={{ 
                color: '#34e89e', 
                fontWeight: 600,
                textTransform: 'none',
                p: 0,
                '&:hover': { bgcolor: 'transparent' }
              }}
            >
              Manage →
            </Button>
          </CardContent>
        </Card>
      </Grid>

      {/* Premium Member */}
      <Grid item xs={12} md={6} lg={4}>
        <Card 
          sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
            }
          }}
          onClick={() => setActiveView('premium')}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ 
                bgcolor: '#059669', 
                borderRadius: 2, 
                p: 1.5, 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Star sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                Premium Member
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
              View benefits and membership settings
            </Typography>
            <Button 
              variant="text" 
              sx={{ 
                color: '#34e89e', 
                fontWeight: 600,
                textTransform: 'none',
                p: 0,
                '&:hover': { bgcolor: 'transparent' }
              }}
            >
              View benefits →
            </Button>
          </CardContent>
        </Card>
      </Grid>

      {/* Your Addresses */}
      <Grid item xs={12} md={6} lg={4}>
        <Card 
          sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
            }
          }}
          onClick={() => setActiveView('addresses')}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ 
                bgcolor: '#f59e0b', 
                borderRadius: 2, 
                p: 1.5, 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <LocationOn sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                Your Addresses
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
              Edit addresses for orders and gifts
            </Typography>
            <Button 
              variant="text" 
              sx={{ 
                color: '#34e89e', 
                fontWeight: 600,
                textTransform: 'none',
                p: 0,
                '&:hover': { bgcolor: 'transparent' }
              }}
            >
              Manage →
            </Button>
          </CardContent>
        </Card>
      </Grid>

      {/* Payment Options */}
      <Grid item xs={12} md={6} lg={4}>
        <Card 
          sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
            }
          }}
          onClick={() => setActiveView('payment')}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ 
                bgcolor: '#10b981', 
                borderRadius: 2, 
                p: 1.5, 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CreditCard sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                Payment options
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
              Edit or add payment methods
            </Typography>
            <Button 
              variant="text" 
              sx={{ 
                color: '#34e89e', 
                fontWeight: 600,
                textTransform: 'none',
                p: 0,
                '&:hover': { bgcolor: 'transparent' }
              }}
            >
              Manage →
            </Button>
          </CardContent>
        </Card>
      </Grid>

      {/* Your Wishlist */}
      <Grid item xs={12} md={6} lg={4}>
        <Card 
          sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
            }
          }}
          onClick={() => setActiveView('wishlist')}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ 
                bgcolor: '#ec4899', 
                borderRadius: 2, 
                p: 1.5, 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Favorite sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                Your Wishlist
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
              View and manage saved items
            </Typography>
            <Button 
              variant="text" 
              sx={{ 
                color: '#34e89e', 
                fontWeight: 600,
                textTransform: 'none',
                p: 0,
                '&:hover': { bgcolor: 'transparent' }
              }}
            >
              View wishlist →
            </Button>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderOrdersView = () => (
    <Box>
      {/* Order Statistics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#34e89e', mb: 1 }}>
                {orders.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#f59e0b', mb: 1 }}>
                ₹{orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Spent
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#10b981', mb: 1 }}>
                {orders.filter(order => order.status === 'delivered').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Delivered
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Order List */}
      <Card sx={{ 
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        bgcolor: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)'
      }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Recent Orders
          </Typography>

          <Grid container spacing={3}>
            {orders.map((order, index) => (
              <Grid item xs={12} key={order.id}>
                <Card sx={{ 
                  border: '1px solid #e5e7eb',
                  borderRadius: 2,
                  '&:hover': {
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                          Order #{order.id}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Placed on {new Date(order.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </Typography>
                      </Box>
                      <Chip 
                        label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        color={getStatusColor(order.status) as any}
                        size="small"
                      />
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        {order.items} item{order.items > 1 ? 's' : ''}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#34e89e' }}>
                        ₹{order.total.toFixed(2)}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Button variant="outlined" size="small" startIcon={<ShoppingBag />}>
                        View Details
                      </Button>
                      <Button variant="outlined" size="small" startIcon={<LocalShipping />}>
                        Track Order
                      </Button>
                      {order.status === 'delivered' && (
                        <Button variant="outlined" size="small">
                          Buy Again
                        </Button>
                      )}
                      {order.status === 'delivered' && (
                        <Button variant="outlined" size="small" color="warning">
                          Return
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );

  const renderSecurityView = () => (
    <Grid container spacing={3}>
      {/* Personal Information */}
      <Grid item xs={12}>
        <Card sx={{ 
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          bgcolor: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)'
        }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Personal Information
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={userData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('name', e.target.value)}
                  disabled={!isEditing}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  value={userData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('email', e.target.value)}
                  disabled={!isEditing}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Mobile Number"
                  value={userData.phone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('phone', e.target.value)}
                  disabled={!isEditing}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  value="••••••••"
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant={isEditing ? 'contained' : 'outlined'}
                startIcon={<Edit />}
                onClick={() => setIsEditing(!isEditing)}
                sx={{
                  bgcolor: isEditing ? '#34e89e' : 'transparent',
                  borderColor: '#34e89e',
                  color: isEditing ? 'white' : '#34e89e',
                  '&:hover': {
                    bgcolor: isEditing ? '#22c55e' : 'rgba(52, 232, 158, 0.1)'
                  }
                }}
              >
                {isEditing ? 'Save Changes' : 'Edit Information'}
              </Button>
              <Button variant="outlined" startIcon={<Lock />}>
                Change Password
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Account Actions */}
      <Grid item xs={12}>
        <Card sx={{ 
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          bgcolor: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)'
        }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Account Actions
            </Typography>

            <List sx={{ p: 0 }}>
              <ListItem sx={{ px: 0, py: 2 }}>
                <ListItemIcon>
                  <Shield sx={{ color: '#4f46e5' }} />
                </ListItemIcon>
                <ListItemText
                  primary="Two-Factor Authentication"
                  secondary="Add an extra layer of security to your account"
                />
                <Button variant="outlined" size="small">
                  Enable
                </Button>
              </ListItem>
              <Divider />
              
              <ListItem sx={{ px: 0, py: 2 }}>
                <ListItemIcon>
                  <Notifications sx={{ color: '#f59e0b' }} />
                </ListItemIcon>
                <ListItemText
                  primary="Login Notifications"
                  secondary="Get notified when someone logs into your account"
                />
                <Switch defaultChecked />
              </ListItem>
              <Divider />
              
              <ListItem sx={{ px: 0, py: 2 }}>
                <ListItemIcon>
                  <Logout sx={{ color: '#ef4444' }} />
                </ListItemIcon>
                <ListItemText
                  primary="Sign Out"
                  secondary="Sign out of your account on this device"
                />
                <Button 
                  variant="outlined" 
                  size="small"
                  color="error"
                  onClick={onLogout}
                  startIcon={<Logout />}
                >
                  Logout
                </Button>
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderPremiumView = () => (
    <Card sx={{ 
      borderRadius: 3,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      bgcolor: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)'
    }}>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Premium Membership
        </Typography>

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Badge sx={{ fontSize: 48, color: '#fbbf24', mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
            Premium Member
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Enjoy exclusive benefits and priority support
          </Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', p: 2, bgcolor: '#f0fdf4', borderRadius: 2 }}>
              <LocalShipping sx={{ color: '#059669', mr: 2 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Free Shipping</Typography>
                <Typography variant="body2" color="text.secondary">On all orders</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', p: 2, bgcolor: '#fef3c7', borderRadius: 2 }}>
              <Star sx={{ color: '#f59e0b', mr: 2 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Priority Support</Typography>
                <Typography variant="body2" color="text.secondary">24/7 assistance</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderAddressesView = () => (
    <Card sx={{ 
      borderRadius: 3,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      bgcolor: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)'
    }}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Your Addresses
          </Typography>
          <Button variant="contained" startIcon={<Add />} sx={{ bgcolor: '#34e89e', '&:hover': { bgcolor: '#22c55e' } }}>
            Add Address
          </Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ border: '2px solid #e5e7eb', borderRadius: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Home sx={{ color: '#6b7280', mr: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Home</Typography>
                  </Box>
                  <Chip label="Default" size="small" color="primary" />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {userData.address}<br />
                  {userData.city}, {userData.state} {userData.zipCode}
                </Typography>
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Button size="small" startIcon={<Edit />}>Edit</Button>
                  <Button size="small" startIcon={<Delete />} color="error">Remove</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ border: '2px solid #e5e7eb', borderRadius: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Work sx={{ color: '#6b7280', mr: 1 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Work</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  456 Business Ave<br />
                  New York, NY 10002
                </Typography>
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Button size="small" startIcon={<Edit />}>Edit</Button>
                  <Button size="small" startIcon={<Delete />} color="error">Remove</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderPaymentView = () => (
    <Card sx={{ 
      borderRadius: 3,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      bgcolor: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)'
    }}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Payment Methods
          </Typography>
          <Button variant="contained" startIcon={<Add />} sx={{ bgcolor: '#34e89e', '&:hover': { bgcolor: '#22c55e' } }}>
            Add Payment Method
          </Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ border: '2px solid #e5e7eb', borderRadius: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CreditCard sx={{ color: '#6b7280', mr: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>•••• 4242</Typography>
                  </Box>
                  <Chip label="Default" size="small" color="primary" />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Visa ending in 4242<br />
                  Expires 12/25
                </Typography>
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Button size="small" startIcon={<Edit />}>Edit</Button>
                  <Button size="small" startIcon={<Delete />} color="error">Remove</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderWishlistView = () => (
    <Card sx={{ 
      borderRadius: 3,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      bgcolor: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)'
    }}>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Your Wishlist
        </Typography>

        <Grid container spacing={3}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item}>
              <Card sx={{ borderRadius: 2 }}>
                <Box sx={{ 
                  height: 200, 
                  bgcolor: '#f3f4f6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Typography variant="body2" color="text.secondary">Product Image</Typography>
                </Box>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Product Name {item}
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#34e89e', fontWeight: 600, mb: 2 }}>
                    ₹99.99
                  </Typography>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    sx={{ bgcolor: '#34e89e', '&:hover': { bgcolor: '#22c55e' } }}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: '#f8fafc',
      py: 2
    }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton 
            onClick={activeView === 'main' ? onBack : () => setActiveView('main')}
            sx={{ 
              color: '#34e89e',
              bgcolor: 'rgba(52, 232, 158, 0.1)',
              '&:hover': { bgcolor: 'rgba(52, 232, 158, 0.2)' }
            }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h5" sx={{ color: '#000000', ml: 2, fontWeight: 600 }}>
            {activeView === 'main' ? 'Your Account' : 
             activeView === 'orders' ? 'Your Orders' :
             activeView === 'security' ? 'Login & Security' :
             activeView === 'premium' ? 'Premium Member' :
             activeView === 'addresses' ? 'Your Addresses' :
             activeView === 'payment' ? 'Payment Options' :
             activeView === 'wishlist' ? 'Your Wishlist' : 'Your Account'}
          </Typography>
        </Box>

        {/* Content */}
        {activeView === 'main' && renderMainView()}
        {activeView === 'orders' && renderOrdersView()}
        {activeView === 'security' && renderSecurityView()}
        {activeView === 'premium' && renderPremiumView()}
        {activeView === 'addresses' && renderAddressesView()}
        {activeView === 'payment' && renderPaymentView()}
        {activeView === 'wishlist' && renderWishlistView()}
      </Container>
    </Box>
  );
};

export default UserProfile;
